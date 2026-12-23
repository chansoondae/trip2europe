import Prose from "@/components/Prose";

type Props = {
  title: string;
  lead: string;
  regions: { wall: string; title: string; text: string; links: { day: number; label: string }[] }[];
};

/** 나라와 도시, 미술관 이름으로 찾는 사람을 위한 소개. 일정에 있는 내용만 적는다. */
export default function Regions({ title, lead, regions }: Props) {
  return (
    <section id="regions" className="info countries" aria-labelledby="regions-title">
      <div>
        <h2 id="regions-title">{title}</h2>
        <p>{lead}</p>
      </div>
      <ul>
        {regions.map(({ wall, title, text, links }) => (
          <li key={title} className={`wall-${wall}`}>
            <h3>{title}</h3>
            <p>
              <Prose>{text}</Prose>
            </p>
            <ul>
              {links.map(({ day, label }) => (
                <li key={day}>
                  <a href={`#day-${day}`}>{label}</a>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}
