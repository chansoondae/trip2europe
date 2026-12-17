import type { PlanB } from "@/data/plan-b";

const MEALS = ["조식", "중식", "석식"] as const;

/** 포함, 불포함, 개별 선택. 식사 횟수와 개별 선택 장소는 일정표에서 센다. */
export default function Fees({ plan }: { plan: PlanB }) {
  const menus = (name: (typeof MEALS)[number]) => plan.days.flatMap(({ day }) => day.meals[name]?.menu ?? []);
  const served = MEALS.map((name) => ({ name, count: menus(name).filter((menu) => menu !== "자유식" && menu !== "기내식").length }));
  const free = MEALS.map((name) => ({ name, count: menus(name).filter((menu) => menu === "자유식").length })).filter(({ count }) => count > 0);
  const total = (list: { count: number }[]) => list.reduce((sum, { count }) => sum + count, 0);
  const list = (meals: { name: string; count: number }[]) => meals.map(({ name, count }) => `${name} ${count}회`).join(", ");
  const optional = plan.days.flatMap(({ plan: { stops } }) =>
    stops.flatMap(({ city, places }) => places.filter(({ mode }) => mode === "개별 선택").map(({ name }) => ({ city, name }))),
  );

  return (
    <section id="fees" className="info fees" aria-labelledby="fees-title">
      <h2 id="fees-title">포함 사항</h2>
      <div className="lists">
        <div>
          <h3>포함</h3>
          <dl>
            <div>
              <dt>교통</dt>
              <dd>트리니티항공 왕복 직항, TGV Lyria 열차, 전용 차량</dd>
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
              <dd>루브르, 오르세, 우피치, 바티칸 우선 입장권</dd>
            </div>
            <div>
              <dt>투어</dt>
              <dd>로마 벤츠 투어, 스위스 전문가 차가운순대와 함께하는 융프라우 하이킹</dd>
            </div>
            <div>
              <dt>패스</dt>
              <dd>융프라우 VIP 패스</dd>
            </div>
            <div>
              <dt>보험</dt>
              <dd>여행자보험</dd>
            </div>
            <div>
              <dt>경비</dt>
              <dd>인솔자와 기사 경비</dd>
            </div>
          </dl>
        </div>
        <div>
          <h3>불포함</h3>
          <ul>
            <li>
              자유식 {total(free)}회 ({list(free)})
            </li>
            <li>물값과 자유 시간에 쓰는 개인 비용</li>
            <li>테이블팁, 객실팁 같은 매너팁. 내지 않아도 불이익은 없습니다.</li>
          </ul>
        </div>
        <div>
          <h3>개별 선택</h3>
          <ul>
            {optional.map(({ city, name }) => (
              <li key={name}>
                {city} {name}
              </li>
            ))}
          </ul>
          <p className="note">원하는 분만 가며, 입장료는 각자 냅니다.</p>
        </div>
      </div>
    </section>
  );
}
