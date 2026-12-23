import { type PlanB, price } from "@/data/plan-b";
import { won } from "@/lib/tour";

const MEALS = ["조식", "중식", "석식"] as const;

/** 포함, 불포함, 선택관광. 식사 횟수와 선택관광은 일정표에서 센다. */
export default function Fees({ plan }: { plan: PlanB }) {
  const menus = (name: (typeof MEALS)[number]) => plan.days.flatMap(({ day }) => day.meals[name]?.menu ?? []);
  const served = MEALS.map((name) => ({ name, count: menus(name).filter((menu) => menu !== "자유식" && menu !== "기내식").length }));
  const free = MEALS.map((name) => ({ name, count: menus(name).filter((menu) => menu === "자유식").length })).filter(({ count }) => count > 0);
  const total = (list: { count: number }[]) => list.reduce((sum, { count }) => sum + count, 0);
  const list = (meals: { name: string; count: number }[]) => meals.map(({ name, count }) => `${name} ${count}회`).join(", ");
  const options = plan.days.flatMap(({ day }) => day.options);

  return (
    <section id="fees" className="info fees" aria-labelledby="fees-title">
      <h2 id="fees-title">포함 사항</h2>
      <div className="lists">
        <div>
          <h3>포함</h3>
          <dl>
            <div>
              <dt>교통</dt>
              <dd>카타르항공 왕복(도하 경유), TGV Lyria 열차, 전용 차량</dd>
            </div>
            <div>
              <dt>숙박</dt>
              <dd>호텔 {plan.days.filter(({ day }) => day.hotels.length > 0).length}박</dd>
            </div>
            <div>
              <dt>식사</dt>
              <dd>
                {total(served)}회 ({list(served)})
              </dd>
            </div>
            <div>
              <dt>입장료</dt>
              <dd>루브르, 오르세, 바티칸 박물관</dd>
            </div>
            <div>
              <dt>투어</dt>
              <dd>스위스 전문가 차가운순대와 함께하는 융프라우 투어</dd>
            </div>
            <div>
              <dt>체험</dt>
              <dd>센강 유람선, 안젤리나 디저트, 뮈렌 케이블카와 산악열차, 피르스트 곤돌라</dd>
            </div>
            <div>
              <dt>패스</dt>
              <dd>융프라우 VIP 패스</dd>
            </div>
            <div>
              <dt>보험</dt>
              <dd>1억원 여행자보험</dd>
            </div>
            <div>
              <dt>경비</dt>
              <dd>인솔자, 현지 가이드와 기사 경비</dd>
            </div>
          </dl>
        </div>
        <div>
          <h3>불포함</h3>
          <ul>
            <li>
              자유식 {total(free)}회 ({list(free)})
            </li>
            <li>싱글차지(1인 객실 사용료) {won(price.single)}</li>
            <li>선택관광</li>
            <li>물값과 자유 시간에 쓰는 개인 비용</li>
            <li>테이블팁, 객실팁 같은 매너팁. 내지 않아도 불이익은 없습니다.</li>
          </ul>
        </div>
        <div>
          <h3>선택관광</h3>
          <ul>
            {options.map(({ title, price }) => (
              <li key={title}>
                {title} {price?.split(" / ")[0].replace("성인 ", "")}
              </li>
            ))}
          </ul>
          <p className="note">원하는 분만 신청하며, 요금은 성인 1인 기준입니다. 최소 10명이 모여야 진행합니다.</p>
        </div>
      </div>
    </section>
  );
}
