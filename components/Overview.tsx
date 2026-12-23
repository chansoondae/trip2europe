import type { PlanB } from "@/data/plan-b";
import { findArt } from "@/lib/art";

/** 날짜마다 도시와 핵심 일정을 한 줄로 보여 준다. 누르면 그날 일정으로 간다. */
export default function Overview({ plan }: { plan: PlanB }) {
  return (
    <section className="overview" aria-labelledby="overview-title">
      <h2 id="overview-title">한눈에 보는 {plan.days.length}일</h2>
      <ol>
        {plan.days.map(({ day, brief, route, art }) => (
          <li key={day.day} className={`wall-${(art && findArt(art)?.wall) ?? "france"}`}>
            <a href={`#day-${day.day}`}>
              <span>
                <b>{day.day}일차</b> {day.date}
              </span>
              <strong>{(route ?? day.cities).join(" – ")}</strong>
              <span>{brief}</span>
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}
