"use client";

import { type ReactNode, useSyncExternalStore } from "react";

type Props = { plans: { id: string; round: string; start: string; title: string; content: ReactNode }[] };

const CHANGED = "planchange";
const subscribe = (notify: () => void) => {
  window.addEventListener("popstate", notify);
  window.addEventListener(CHANGED, notify);
  return () => {
    window.removeEventListener("popstate", notify);
    window.removeEventListener(CHANGED, notify);
  };
};

/** 고른 출발일은 주소(?date=2027-05-19)에 남아 그대로 공유할 수 있다. */
export default function PlanTabs({ plans }: Props) {
  const wanted = useSyncExternalStore(subscribe, () => new URLSearchParams(window.location.search).get("date"), () => null);
  const current = plans.find((plan) => plan.id === wanted) ?? plans[0];

  const pick = (id: string) => {
    window.history.replaceState(null, "", `?date=${id}`);
    window.dispatchEvent(new Event(CHANGED));
  };

  return (
    <>
      <section className="departures plans" aria-labelledby="plans-title">
        <h2 id="plans-title">출발일을 고르세요</h2>
        <ul>
          {plans.map((plan) => (
            <li key={plan.id}>
              <button type="button" aria-pressed={plan === current} onClick={() => pick(plan.id)}>
                <span>{plan.round}</span>
                <b>{plan.start}</b>
                <strong>{plan.title}</strong>
              </button>
            </li>
          ))}
        </ul>
      </section>
      <div key={current.id}>{current.content}</div>
    </>
  );
}
