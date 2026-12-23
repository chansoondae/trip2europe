"""
8박 10일 견적서 엑셀을 만든다. 일정은 data/plan-b.ts에서 읽으므로, 일정을 고친 뒤 다시 실행하면 된다.
  python3 scripts/make_quote.py
결과: quotes/quote-artfrnd-8n10d.xlsx (업체에 보내는 파일이라 사이트에는 올리지 않는다)
서식은 랜드사 비교안(프스이 A안 7박9일)과 같게 맞췄다.
"""
import json
import re
import subprocess
from functools import partial
from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "quotes" / "quote-artfrnd-8n10d.xlsx"
SHEET = "8박10일 파리>로마"
# 견적 기준 인원. 인원이 정해지면 여기만 고친다.
GROUP = "성인 31명 기준"

FONT = "맑은 고딕"
INK, TEAL, NAVY, GRAY, PURPLE = "25384A", "078EA8", "153A65", "7F8C99", "7030A0"
fill = lambda rgb: PatternFill("solid", fgColor=rgb)
HEAD_FILL, PLACE_FILL, TEXT_FILL, HOTEL_FILL, WHITE = map(fill, ["08D1D9", "E3F3E9", "FFF0E5", "DEEDF8", "FFFFFF"])
thin = Side(style="thin")


def plan_json(source="plan-b"):
    out = subprocess.run(
        ["node", "--disable-warning=MODULE_TYPELESS_PACKAGE_JSON", str(ROOT / "scripts" / "plan-json.mjs"), source],
        check=True, capture_output=True, text=True,
    )
    return json.loads(out.stdout)


def mmdd(date):
    """'5월 14일(금)' → ('05/14', '금')"""
    m = re.match(r"(\d+)월 (\d+)일\((.)\)", date)
    return f"{int(m[1]):02d}/{int(m[2]):02d}", m[3]


menu_name = lambda menu: re.sub(r"\[(.+?)\].*", r"(\1)", menu)


def meals_text(day, plan, first):
    lines = []
    for name in ("조식", "중식", "석식"):
        meal = day["meals"].get(name)
        if not meal:
            if first:
                lines.append(f"{name} : 불포함")
            continue
        dish = (plan.get("dishes") or {}).get(name)
        lines.append(f"{name} : {menu_name(meal['menu'])}" + (f"\n   └ {dish}" if dish else ""))
    return "\n".join(lines)


def transport(arrive):
    return next((by for word, by in (("차량", "전용차량"), ("유람선", "유람선"), ("산악열차", "산악열차")) if word in arrive), "")


def flight_line(f, depart):
    return (
        f"{f['from']['city']}({f['from']['code']}) {f['from']['time']} 출발 · {f['to']['city'].replace('다음 날 ', '')} 향발"
        f" ({f['airline']} {f['number']}, 약 {f['duration']})"
    )


def day_rows(item, index, total, prev_flight, modes=None, start_city=None, first_day_tour=False):
    """그날의 행. 각 행은 (지역, 교통, 시간, 일정, 종류). modes는 관광지 이름별로 바꿔 적을 관람 방식, start_city는 아침에 떠나는 도시, first_day_tour는 도착한 날에도 관광을 하는지."""
    day, plan = item["day"], item["plan"]
    rows = []
    add = lambda text, kind="text", city="", by="", time="": rows.append([city, by, time, text, kind])

    def add_places(stop):
        for place in stop["places"]:
            mode = place.get("mode")
            # 융프라우 VIP 패스는 당사가 직접 사므로 견적에서 뺀다.
            if "VIP 패스" in place["name"]:
                mode = "개별 구매"
            mode = (modes or {}).get(place["name"], mode)
            title = f"【{place['name']}】" + (f" {mode}" if mode and mode != place["name"] else "")
            train = re.search(r"(\d\d:\d\d) 출발", place["text"]) if place["name"].startswith("TGV") else None
            add(title, "place", by="TGV" if train else "", time=train[1] if train else "")
            add(place["text"], "desc")

    if index == 0:
        # 날짜는 회차마다 다르므로 견적서에는 "전날"로 적는다.
        meets = any(stop["city"] == "인천" for stop in plan["stops"])
        add("출발 전날 밤 11시까지 인천국제공항 집합 · 출국 수속" if meets else "인천국제공항 출국 수속", city="인천", by="항공")
        for k, f in enumerate(day["flights"]):
            last = k == len(day["flights"]) - 1
            add(flight_line(f, True), "plain", by=f["number"], time=f["from"]["time"])
            add(f"{f['to']['city']}({f['to']['code']}) {f['to']['time']} 도착 및 {'입국 수속' if last else '환승'}", "plain", city=f["to"]["city"], time=f["to"]["time"])
        if first_day_tour:
            add("현지 미팅 후 관광", "plain", by="전용차량")
            for stop in plan["stops"]:
                if stop["city"] != "인천":
                    add_places(stop)
            for note in plan.get("notes") or []:
                add(f"※ {note}", "note")
        else:
            add("현지 미팅 후 호텔 이동", "plain", by="전용차량")
        add("호텔 투숙 및 휴식", "plain")
    elif index == total - 1:
        f = day["flights"][-1] if day["flights"] else prev_flight
        if day["flights"]:
            add(flight_line(f, True), "plain", city=f["from"]["city"], by=f["number"], time=f["from"]["time"])
        add(f"인천국제공항(ICN) {f['to']['time'] if f else ''} 도착 · 해산", "plain", city="인천", by="항공", time=f["to"]["time"] if f else "")
        add("안녕히 가십시오.", "plain")
    else:
        first = plan["stops"][0] if plan["stops"] else None
        starts_by_train = first and "TGV" in (first.get("arrive") or "")
        # 융프라우 VIP 패스로 다니는 날은 산악열차를 타므로 차량이 필요 없다.
        pass_day = any("VIP 패스" in p["name"] for s in plan["stops"] for p in s["places"])
        add("호텔 조식 후 출발", "plain", city=start_city or day["cities"][0], by="" if starts_by_train or pass_day else "전용차량", time="전일")
        for stop in plan["stops"]:
            if stop.get("arrive"):
                # 열차는 아래 열차 행에 시각과 함께 적는다.
                add(f"{stop['city']} 이동 ({stop['arrive']})", "plain", city=stop["city"], by="" if "TGV" in stop["arrive"] else transport(stop["arrive"]))
            elif rows[-1][0] != stop["city"] and stop["city"] not in [r[0] for r in rows]:
                rows[-1][0] = rows[-1][0] or stop["city"]
            add_places(stop)
        for note in plan.get("notes") or []:
            add(f"※ {note}", "note")
        if day["flights"]:
            f = day["flights"][0]
            add(f"{f['from']['city']} 공항 이동 및 출국 수속", "plain", by="전용차량")
            add(flight_line(f, True), "plain", by=f["number"], time=f["from"]["time"])
        else:
            add("호텔 투숙 및 휴식", "plain")

    hotels = day["hotels"]
    if hotels:
        h = hotels[0]
        name = h["name"] if h["name"] == h["nameEn"] else f"{h['name']} ({h['nameEn']})"
        add(f"HOTEL : {name} {int(h['stars'])}★ 또는 동급", "hotel")
        if len(hotels) > 1:
            add("동급 후보 : " + ", ".join(x["nameEn"] for x in hotels[1:]), "note")
    elif index < total - 1:
        add("HOTEL : 기내박", "hotel")
    return rows


def conditions(deps):
    days = deps[0]["days"]
    places = [p for d in days for s in d["plan"]["stops"] for p in s["places"]]
    flights = [f for d in days for f in d["day"]["flights"]]
    # "파리 08:18 출발, 제네바 11:36 도착" → "TGV Lyria (파리 → 제네바)"
    route = lambda text: re.search(r"(\S+) \d\d:\d\d 출발, (\S+) \d\d:\d\d 도착", text)
    trains = [f"{p['name']} ({m[1]} → {m[2]})" for p in places if p["name"].startswith("TGV") and (m := route(p["text"]))]
    dishes = list(dict.fromkeys(x for d in days for x in (d["plan"].get("dishes") or {}).values() if x))
    legs = " / ".join(f"{f['number']} ({f['from']['city']} → {f['to']['city']})" for f in flights)
    return [
        f"1. {GROUP}",
        "2. 출발일 : " + ", ".join(f"{d['start']} 출발 ~ {d['back']} 귀국" for d in deps),
        f"3. 항공 : {flights[0]['airline']} 왕복, 도하 경유 · {legs}",
        "4. 교통 : 전용차량, " + ", ".join(trains) + " 1회",
        "5. 포함 : 루브르, 오르세, 바티칸 박물관, 센강 유람선, 안젤리나 디저트, 뮈렌 케이블카와 산악열차, 피르스트 곤돌라",
        "6. 융프라우 VIP 패스 : 개별 구매 (견적 제외)",
        "7. 4일차 인터라켄 : 차가운순대와 융프라우 투어 (차량, 현지 가이드 불필요)",
        "8. 인솔자 : 당사 인솔 / 현지 가이드 : 파리, 이탈리아 구간만 / NO쇼핑 / 가이드·기사 경비 포함",
        "9. 특식 : " + ", ".join(dishes),
    ]


def fees(deps):
    days = deps[0]["days"]
    menus = lambda name: [d["day"]["meals"][name]["menu"] for d in days if name in d["day"]["meals"]]
    count = lambda pred: [(n, c) for n in ("조식", "중식", "석식") if (c := sum(pred(m) for m in menus(n)))]
    fmt = lambda xs: f"{sum(c for _, c in xs)}회 (" + ", ".join(f"{n} {c}회" for n, c in xs) + ")"
    nights = sum(1 for d in days if d["day"]["hotels"])
    return [
        ("포함", [
            "교통 : 카타르항공 왕복(도하 경유), TGV Lyria 열차, 전용 차량",
            f"숙박 : 호텔 {nights}박 (2인 1실)",
            f"식사 : {fmt(count(lambda m: m not in ('자유식', '기내식')))}",
            "입장료 : 루브르, 오르세, 바티칸 박물관",
            "체험 : 센강 유람선, 안젤리나 디저트, 뮈렌 케이블카와 산악열차, 피르스트 곤돌라",
            "보험 : 여행자보험",
            "경비 : 현지 가이드(파리, 이탈리아)와 기사 경비",
        ]),
        ("불포함", [
            f"자유식 {fmt(count(lambda m: m == '자유식'))}",
            "융프라우 VIP 패스 (개별 구매)",
            "선택관광",
            "인솔자 경비 (당사 인솔)",
            "물값과 자유 시간에 쓰는 개인 비용",
            "테이블팁, 객실팁 같은 매너팁 (지불 여부에 따른 불이익 없음)",
        ]),
        ("선택관광", [f"{o['title']} : {o['price'].split(' / ')[0]}" for d in days for o in d["day"]["options"]]),
    ]


def build_sheet(ws, heading, deps, lines, fee_rows, rows_of=day_rows):
    ws.sheet_view.showGridLines = False
    for col, width in zip("ABCDEFGH", [10, 11, 10, 8, 14, 14, 44, 28]):
        ws.column_dimensions[col].width = width
    font = lambda **kw: Font(name=FONT, **{"size": 9, "color": INK, **kw})
    center = Alignment(horizontal="center", vertical="center", wrap_text=True)
    left = Alignment(horizontal="left", vertical="center", wrap_text=True)

    ws["A1"] = heading
    ws["A1"].font = Font(name=FONT, size=14, bold=True)
    r = 3
    for line in lines:
        ws.cell(r, 1, line).font = Font(name=FONT, size=11 if not line.startswith("※") else 10, color=None if not line.startswith("※") else "C00000")
        r += 1
    r += 1

    header = r
    for col, text in zip("ABCDEH", ["일 자", "지 역", "교 통", "시 간", "일  정", "식 사"]):
        ws[f"{col}{r}"] = text
    ws.merge_cells(f"E{r}:G{r}")
    for c in range(1, 9):
        cell = ws.cell(r, c)
        cell.font, cell.fill, cell.alignment = Font(name=FONT, size=10, bold=True, color=PURPLE), HEAD_FILL, center
        cell.border = Border(left=thin, right=thin, top=thin, bottom=thin)
    ws.print_title_rows = f"{r}:{r}"
    r += 1

    days = deps[0]["days"]
    prev_flight = None
    for i, item in enumerate(days):
        rows = rows_of(item, i, len(days), prev_flight)
        if item["day"]["flights"]:
            prev_flight = item["day"]["flights"][0]
        date, week = mmdd(item["day"]["date"])
        stamps = [f"제{i + 1}일", date, week] + [f"({mmdd(d['days'][i]['day']['date'])[0]})" for d in deps[1:]]
        while len(rows) < len(stamps):
            rows.append(["", "", "", "", "plain"])
        start, end = r, r + len(rows) - 1
        for j, (city, by, time, text, kind) in enumerate(rows):
            row = r + j
            if j < len(stamps):
                ws.cell(row, 1, stamps[j])
            ws.cell(row, 2, city or None)
            ws.cell(row, 3, by or None)
            ws.cell(row, 4, time or None)
            ws.cell(row, 5, text or None)
            ws.merge_cells(start_row=row, start_column=5, end_row=row, end_column=7)
            style = {
                "place": (font(bold=True), PLACE_FILL),
                "desc": (font(), TEXT_FILL),
                "hotel": (font(bold=True, color=NAVY), HOTEL_FILL),
                "note": (font(size=8, color=GRAY), WHITE),
            }.get(kind, (font(), WHITE))
            for c in range(1, 9):
                cell = ws.cell(row, c)
                cell.font = font(bold=(c == 1 and j == 0), color=TEAL if c == 1 and j == 0 else INK)
                cell.fill = WHITE
                cell.alignment = center
                cell.border = Border(left=thin, right=thin, top=thin if row == start else None, bottom=thin if row == end else None)
            ws.cell(row, 5).font, ws.cell(row, 5).fill, ws.cell(row, 5).alignment = style[0], style[1], left
            # 긴 설명은 두 줄로 보이게 높이를 준다.
            if len(text) > 60:
                ws.row_dimensions[row].height = 24
        meal = ws.cell(start, 8, meals_text(item["day"], item["plan"], i == 0))
        ws.merge_cells(start_row=start, start_column=8, end_row=end, end_column=8)
        meal.alignment = Alignment(horizontal="left", vertical="top", wrap_text=True)
        r = end + 1

    r += 1
    for label, items in fee_rows:
        ws.cell(r, 1, label).font = Font(name=FONT, size=10, bold=True, color=PURPLE)
        ws.cell(r, 1).fill = HEAD_FILL
        ws.cell(r, 1).alignment = center
        ws.merge_cells(start_row=r, start_column=1, end_row=r + len(items) - 1, end_column=1)
        for k, text in enumerate(items):
            cell = ws.cell(r + k, 2, text)
            cell.font = font(size=10)
            ws.merge_cells(start_row=r + k, start_column=2, end_row=r + k, end_column=8)
            for c in range(1, 9):
                ws.cell(r + k, c).border = Border(left=thin if c in (1, 2) else None, right=thin if c in (1, 8) else None, top=thin if k == 0 else None, bottom=thin if k == len(items) - 1 else None)
        r += len(items)
    r += 1
    ws.cell(r, 1, "♣ 상기 일정은 항공 및 현지 사정에 의해 변경될 수 있습니다. ♣").font = Font(name=FONT, size=10)

    ws.freeze_panes = f"A{header + 1}"
    ws.page_setup.paperSize = ws.PAPERSIZE_A4
    ws.page_setup.orientation = "portrait"
    ws.page_setup.fitToWidth, ws.page_setup.fitToHeight = 1, 0
    ws.sheet_properties.pageSetUpPr.fitToPage = True
    ws.print_options.horizontalCentered = True
    ws.page_margins.left = ws.page_margins.right = 0.4


def main():
    departures = plan_json()
    wb = Workbook()
    wb.active.title = SHEET
    build_sheet(wb.active, "[ 아트프렌즈 프스이 8박10일 파리 → 로마 일정 견적 ]", departures, conditions(departures), fees(departures), partial(day_rows, first_day_tour=True))
    wb.save(OUT)
    print(OUT)


if __name__ == "__main__":
    main()
