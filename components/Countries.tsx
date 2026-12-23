/**
 * 나라별 투어 소개. "스위스 여행", "바티칸 투어"처럼 나라와 도시로 찾는 사람을 위한 글이다.
 * 일정에 실제로 있는 내용만 적고, 검색어를 늘어놓지 않는다.
 */
const COUNTRIES = [
  {
    wall: "france",
    title: "프랑스 여행, 파리 가이드 투어",
    text: "파리 여행의 중심인 루브르 박물관과 오르세 미술관을 하루에 모두 봅니다. 파리는 현지 가이드가 안내하고, 에펠탑과 개선문, 센강 유람선까지 둘러봅니다.",
    links: [
      { day: 1, label: "1일차 에펠탑, 개선문" },
      { day: 2, label: "2일차 루브르, 오르세" },
    ],
  },
  {
    wall: "swiss",
    title: "스위스 여행, 융프라우 가이드 투어",
    text: "인터라켄에 이틀을 묵으며 뮈렌과 융프라우, 그린델발트 피르스트를 찾아갑니다. 융프라우 투어는 그날 날씨에 맞는 코스로 하루 동안 진행하고, 융프라우 VIP 패스는 요금에 들어 있습니다.",
    links: [
      { day: 3, label: "3일차 라우터브루넨, 뮈렌" },
      { day: 4, label: "4일차 융프라우 투어" },
      { day: 5, label: "5일차 그린델발트 피르스트" },
    ],
  },
  {
    wall: "italy",
    title: "이탈리아 여행, 로마·바티칸 가이드 투어",
    text: "베네치아 여행과 피렌체 여행을 하루씩 하고 로마로 갑니다. 이탈리아도 현지 가이드가 안내하며, 바티칸 투어에서는 박물관과 시스티나 예배당, 성 베드로 대성당 안을 봅니다.",
    links: [
      { day: 6, label: "6일차 베네치아" },
      { day: 7, label: "7일차 피렌체" },
      { day: 8, label: "8일차 바티칸 투어" },
      { day: 9, label: "9일차 로마 투어" },
    ],
  },
];

export default function Countries() {
  return (
    <section id="countries" className="info countries" aria-labelledby="countries-title">
      <div>
        <h2 id="countries-title">세 나라를 잇는 서유럽 패키지</h2>
        <p>항공과 숙소, 가이드 투어를 한 번에 묶은 8박 10일 유럽 여행입니다.</p>
      </div>
      <ul>
        {COUNTRIES.map(({ wall, title, text, links }) => (
          <li key={wall} className={`wall-${wall}`}>
            <h3>{title}</h3>
            <p>{text}</p>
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
