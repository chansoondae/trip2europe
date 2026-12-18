"""
7박 9일 견적서 엑셀을 만든다. 일정은 data/plan-b.ts에서 읽으므로, 일정을 고친 뒤 다시 실행하면 된다.
  python3 scripts/make_quote.py
결과: public/quote-artfrnd-7n9d.xlsx (첫 화면의 '견적서' 버튼이 내려받는 파일)
서식은 랜드사 비교안(프스이 A안 7박9일)과 같게 맞췄다.
"""
import json
import re
import subprocess
from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "quote-artfrnd-7n9d.xlsx"
SHEETS = {"파리 → 로마": "7박9일 파리>로마", "로마 → 파리": "7박9일 로마>파리"}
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


def day_rows(item, index, total, prev_flight, modes=None, start_city=None):
    """그날의 행. 각 행은 (지역, 교통, 시간, 일정, 종류). modes는 관광지 이름별로 바꿔 적을 관람 방식, start_city는 아침에 떠나는 도시."""
    day, plan = item["day"], item["plan"]
    rows = []
    add = lambda text, kind="text", city="", by="", time="": rows.append([city, by, time, text, kind])

    if index == 0:
        f = day["flights"][0]
        add("인천국제공항 출국 수속", city=f["from"]["city"], by="항공")
        add(flight_line(f, True), "plain", by=f["number"], time=f["from"]["time"])
        add(f"{f['to']['city']}({f['to']['code']}) {f['to']['time']} 도착 및 입국 수속", "plain", city=f["to"]["city"], time=f["to"]["time"])
        add("현지 미팅 후 호텔 이동", "plain", by="전용차량")
        add("호텔 투숙 및 휴식", "plain")
    elif index == total - 1:
        f = prev_flight
        add(f"인천국제공항(ICN) {f['to']['time'] if f else ''} 도착 · 해산", "plain", city="인천", by="항공", time=f["to"]["time"] if f else "")
        add("안녕히 가십시오.", "plain")
    else:
        first = plan["stops"][0] if plan["stops"] else None
        starts_by_train = first and "TGV" in (first.get("arrive") or "")
        add("호텔 조식 후 출발", "plain", city=start_city or day["cities"][0], by="" if starts_by_train else "전용차량", time="전일")
        for stop in plan["stops"]:
            if stop.get("arrive"):
                # 열차는 아래 열차 행에 시각과 함께 적는다.
                add(f"{stop['city']} 이동 ({stop['arrive']})", "plain", city=stop["city"], by="" if "TGV" in stop["arrive"] else transport(stop["arrive"]))
            elif rows[-1][0] != stop["city"] and stop["city"] not in [r[0] for r in rows]:
                rows[-1][0] = rows[-1][0] or stop["city"]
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
    first = deps[0]
    days = first["days"]
    places = [p for d in days for s in d["plan"]["stops"] for p in s["places"]]
    out_f, back_f = days[0]["day"]["flights"][0], next(d["day"]["flights"][0] for d in days[1:] if d["day"]["flights"])
    # "파리 07:54 출발, 로잔 11:37 도착" → "TGV Lyria 9261 (파리 → 로잔)"
    route = lambda text: re.search(r"(\S+) \d\d:\d\d 출발, (\S+) \d\d:\d\d 도착", text)
    trains = [f"{p['name']} ({m[1]} → {m[2]})" for p in places if p["name"].startswith("TGV") and (m := route(p["text"]))]
    dishes = []
    for d in days:
        for name, dish in (d["plan"].get("dishes") or {}).items():
            if dish and dish not in dishes:
                dishes.append(dish)
    lines = [
        f"1. {GROUP}",
        "2. 출발일 : " + ", ".join(f"{d['start']} 출발 ~ {d['back']} 귀국" for d in deps),
        f"3. 항공 : {out_f['airline']} 왕복 직항 {out_f['number']} ({out_f['from']['city']} → {out_f['to']['city']}) / {back_f['number']} ({back_f['from']['city']} → 인천) · 시각은 예정",
        "4. 교통 : 전용차량, " + ", ".join(trains) + " 1회",
        "5. 포함 : 루브르, 오르세, 우피치, 바티칸(우선 입장권), 로마 벤츠 투어",
        "6. 융프라우 VIP 패스 : 개별 구매 (견적 제외)",
        "7. 스위스 3일간 : 그린델발트 탐방, 융프라우 하이킹 (현지 가이드 불필요)",
        "8. 인솔자 : 당사 인솔 / 현지 가이드 : 파리, 이탈리아 구간만 / NO쇼핑, NO옵션 / 가이드·기사 경비 포함",
        "9. 특식 : " + ", ".join(dishes),
    ]
    # 같은 방향인데 날마다 내용이 다른 출발일(예: 6월 2일 공화국 기념일)을 적는다.
    for other in deps[1:]:
        for a, b in zip(first["days"], other["days"]):
            if a["brief"] != b["brief"]:
                n = b["day"]["day"]
                date, _ = mmdd(b["day"]["date"])
                lines.append(f"※ {mmdd(other['days'][0]['day']['date'])[0]} 출발은 {n}일차({date}) 순서 변경 : {b['brief']} — {(b['plan'].get('notes') or [''])[0]}")
    return lines, [p for p in places if p.get("mode") == "개별 선택"]


def fees(deps, optional):
    days = deps[0]["days"]
    menus = lambda name: [d["day"]["meals"][name]["menu"] for d in days if name in d["day"]["meals"]]
    count = lambda pred: [(n, sum(pred(m) for m in menus(n))) for n in ("조식", "중식", "석식")]
    served = count(lambda m: m not in ("자유식", "기내식"))
    free = [(n, c) for n, c in count(lambda m: m == "자유식") if c]
    fmt = lambda xs: f"{sum(c for _, c in xs)}회 (" + ", ".join(f"{n} {c}회" for n, c in xs) + ")"
    nights = sum(1 for d in days if d["day"]["hotels"])
    seen, opt = set(), []
    for d in days:
        for s in d["plan"]["stops"]:
            for p in s["places"]:
                if p.get("mode") == "개별 선택" and p["name"] not in seen:
                    seen.add(p["name"])
                    opt.append(f"{s['city']} {p['name']}")
    return [
        ("포함", [
            "교통 : 트리니티항공 왕복 직항, TGV Lyria 열차, 전용 차량",
            f"숙박 : 호텔 {nights}박 (2인 1실)",
            f"식사 : {fmt(served)}",
            "입장료 : 루브르, 오르세, 우피치, 바티칸 우선 입장권",
            "투어 : 로마 벤츠 투어",
            "보험 : 여행자보험",
            "경비 : 현지 가이드(파리, 이탈리아)와 기사 경비",
        ]),
        ("불포함", [
            f"자유식 {fmt(free)}",
            "융프라우 VIP 패스 (개별 구매)",
            "인솔자 경비 (당사 인솔)",
            "물값과 자유 시간에 쓰는 개인 비용",
            "테이블팁, 객실팁 같은 매너팁 (지불 여부에 따른 불이익 없음)",
        ]),
        ("개별 선택", (opt or ["없음"]) + ["원하는 분만 가며, 입장료는 각자 냅니다."]),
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
    wb.remove(wb.active)
    for title, name in SHEETS.items():
        deps = [d for d in departures if d["title"] == title]
        lines, optional = conditions(deps)
        build_sheet(wb.create_sheet(name), f"[ 아트프렌즈 프스이 7박9일 {title} 일정 견적 ]", deps, lines, fees(deps, optional))
    wb.save(OUT)
    print(OUT)


if __name__ == "__main__":
    main()
