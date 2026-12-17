"use client";

import { useEffect, useRef, useState } from "react";

type Props = { days: { day: number; date: string; city: string; wall?: string }[] };

export default function DayNav({ days }: Props) {
  const [active, setActive] = useState(days[0].day);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number(entry.target.id.replace("day-", "")));
        }
      },
      { rootMargin: "-30% 0px -65% 0px" },
    );
    document.querySelectorAll("section[id^=day-]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const box = list.current;
    const item = box?.querySelector<HTMLElement>("[aria-current]");
    if (box && item) {
      box.scrollTo({ left: item.offsetLeft - box.clientWidth / 2 + item.clientWidth / 2 });
    }
  }, [active]);

  return (
    <nav className="daynav" aria-label="일자별 일정">
      <ol ref={list}>
        {days.map(({ day, date, city, wall }) => (
          <li key={day} className={wall && `wall-${wall}`}>
            <a href={`#day-${day}`} aria-current={active === day ? "true" : undefined}>
              <b>{day}일차</b>
              <span>{city}</span>
              <span className="sr">{date}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
