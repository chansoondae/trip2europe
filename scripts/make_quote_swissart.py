"""
뮌스터·카셀·바젤 7박 9일 견적서 엑셀을 만든다. 일정은 data/swissart.ts에서 읽으므로, 일정을 고친 뒤 다시 실행하면 된다.
  python3 scripts/make_quote_swissart.py
결과: public/quote-artfrnd-swissart-7n9d.xlsx (/swissart의 '견적서' 버튼이 내려받는 파일)
서식은 make_quote.py와 같다.
"""
from openpyxl import Workbook

from make_quote import ROOT, build_sheet, day_rows, plan_json

OUT = ROOT / "public" / "quote-artfrnd-swissart-7n9d.xlsx"
# 견적 기준 인원. 인원이 정해지면 여기만 고친다.
GROUP = "인원 : 미정"
# 당사나 손님이 따로 사므로 견적에서 빼는 곳
MODES = {
    "루체른 호수 유람선": "자체 수배 (견적 제외)",
    "리기산 등정": "자체 수배 (견적 제외)",
    "로젠가르트 미술관": "개별 구매 (견적 제외)",
}
# 입장권은 모두 당사가 자체 수배한다.
TICKETS = ["도큐멘타 16", "스트라스부르 현대미술관", "비트라 디자인 미술관", "아트바젤", "운터린덴 미술관", "도미니크회 성당", "슈테델 미술관"]
MODES |= {name: "내부 관람, 입장권 자체 수배 (견적 제외)" for name in TICKETS}
# 손님에게 하는 안내라 견적서에는 적지 않는다.
SKIP_NOTE = "입장권은 아트프렌즈에서"
# 페이지에 걸린 그림을 가리키는 말과 지난 행사 소개도 견적서에는 필요 없다.
SKIP_PLACE = "2026년 언리미티드 화제작"
PAGE_WORDS = ("오늘의 그림인 ", "오늘의 그림 속 광장입니다. ")


def quote_place(place):
    text = place["text"]
    for words in PAGE_WORDS:
        text = text.replace(words, "")
    return {**place, "text": text}


def rows_for(days):
    def rows_of(item, index, total, prev_flight):
        stops = item["plan"]["stops"]
        plan = {
            **item["plan"],
            # 공항 이동은 항공편 행에서 적는다.
            "stops": [
                {**s, "places": [quote_place(p) for p in s["places"] if p["name"] != SKIP_PLACE]}
                for s in stops if not s["city"].endswith("공항")
            ],
            "notes": [n for n in item["plan"].get("notes") or [] if SKIP_NOTE not in n],
        }
        start = days[index - 1]["plan"]["stops"][-1]["city"] if 0 < index < total - 1 else None
        rows = day_rows({**item, "plan": plan}, index, total, prev_flight, MODES, start)
        if index == 0:
            i = next(i for i, row in enumerate(rows) if row[3] == "현지 미팅 후 호텔 이동")
            rows[i][0], rows[i][3] = stops[0]["city"], f"현지 미팅 후 {stops[0]['city']} 이동 ({stops[0]['arrive']})"
        return rows

    return rows_of


def meal_counts(days, pred):
    counts = [(n, sum(1 for d in days if (m := d["day"]["meals"].get(n)) and pred(m["menu"]))) for n in ("조식", "중식", "석식")]
    counts = [(n, c) for n, c in counts if c]
    return f"{sum(c for _, c in counts)}회 (" + ", ".join(f"{n} {c}회" for n, c in counts) + ")"


def main():
    tour = plan_json("swissart")[0]
    days = tour["days"]
    out_f, back_f = [f for d in days for f in d["day"]["flights"]]
    dishes = list(dict.fromkeys(x for d in days for x in (d["plan"].get("dishes") or {}).values()))
    nights = sum(1 for d in days if d["day"]["hotels"])
    lines = [
        f"1. {GROUP}",
        f"2. 출발일 : {tour['start']} 출발 ~ {tour['back']} 귀국",
        f"3. 항공 : {out_f['airline']} 왕복 직항 {out_f['number']} ({out_f['from']['city']} → {out_f['to']['city']}) / {back_f['number']} ({back_f['from']['city']} → 인천) · 시각은 예정",
        "4. 교통 : 전용차량 (5일차는 뮐루즈 ↔ 루체른 시내 왕복만)",
        "5. 루체른 호수 유람선, 리기산 산악열차 : 세이버 데이 패스로 당사 자체 수배 (견적 제외)",
        "6. 로젠가르트 미술관 : 손님 개별 구매 (견적 제외)",
        "7. 그 밖의 미술관, 도큐멘타, 아트바젤 입장권 : 모두 당사 자체 수배 (견적 제외)",
        f"8. 특식 : {', '.join(dishes)}",
    ]
    fee_rows = [
        ("포함", [
            f"교통 : {out_f['airline']} 왕복 직항, 전용 차량",
            f"숙박 : 3~4성급 호텔 {nights}박",
            f"식사 : {meal_counts(days, lambda m: m not in ('자유식', '기내식'))}",
        ]),
        ("불포함", [
            f"자유식 {meal_counts(days, lambda m: m == '자유식')}",
            "루체른 호수 유람선, 리기산 산악열차 (세이버 데이 패스, 당사 자체 수배)",
            "로젠가르트 미술관 입장권 (손님 개별 구매)",
            "그 밖의 미술관, 도큐멘타, 아트바젤 입장권 (당사 자체 수배)",
            "물값과 자유 시간에 쓰는 개인 비용",
            "식당, 객실 등의 매너 팁",
        ]),
    ]
    wb = Workbook()
    build_sheet(wb.active, f"[ 아트프렌즈 {tour['title']} 7박9일 일정 견적 ]", [tour], lines, fee_rows, rows_for(days))
    wb.active.title = "7박9일 뮌스터·카셀·바젤"
    wb.save(OUT)
    print(OUT)


if __name__ == "__main__":
    main()
