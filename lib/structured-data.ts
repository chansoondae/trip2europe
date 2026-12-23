import { departures, price } from "@/data/plan-b";
import { site } from "@/lib/site";

/** 검색 엔진이 읽는 여행 정보(schema.org). 화면에 있는 내용만 적는다. */
export function tripJsonLd({ name, description }: { name: string; description: string }) {
  const agency = `${site.url}/#agency`;
  const { days } = departures[0];
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": `${site.url}/#website`, name: site.name, url: site.url, inLanguage: "ko" },
      {
        "@type": "TravelAgency",
        "@id": agency,
        name: site.name,
        legalName: site.company,
        url: site.url,
        image: `${site.url}/opengraph-image.jpg`,
        telephone: `+82-${site.phone.replace(/^0/, "")}`,
        email: site.email,
        sameAs: ["https://cafe.naver.com/amateurmagician", "https://www.youtube.com/@artfrnds"],
        address: { "@type": "PostalAddress", streetAddress: site.address, addressCountry: "KR" },
      },
      {
        "@type": "TouristTrip",
        "@id": `${site.url}/#trip`,
        name,
        description,
        url: site.url,
        image: `${site.url}/opengraph-image.jpg`,
        provider: { "@id": agency },
        itinerary: {
          "@type": "ItemList",
          numberOfItems: days.length,
          itemListElement: days.map(({ day, brief }, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: `${day.day}일차 ${day.cities.join(" – ")}`,
            description: brief,
          })),
        },
        offers: departures.map(({ id, round, start, back }) => ({
          "@type": "Offer",
          name: `${round} ${start} 출발, ${back} 귀국`,
          price: price.adult,
          priceCurrency: "KRW",
          url: `${site.url}/?date=${id}`,
          seller: { "@id": agency },
        })),
      },
    ],
  };
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
