import Link from "next/link";
import { idOf, longDate, tours } from "@/lib/tour";

export default function Departures({ current }: { current: string }) {
  return (
    <section className="departures" aria-labelledby="departures-title">
      <h2 id="departures-title">출발일을 고르세요</h2>
      <ul>
        {tours.map((tour) => {
          const id = idOf(tour);
          return (
            <li key={id}>
              <Link href={`/original/${id}`} scroll={false} aria-current={id === current ? "page" : undefined}>
                <b>{longDate(tour.days[0].date)}</b>
                <span>{longDate(tour.days[tour.days.length - 1].date)} 귀국</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
