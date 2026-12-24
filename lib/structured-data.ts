import { benelux } from "@/data/benelux";
import { departures as spainDepartures, price as spainPrice, spain } from "@/data/spain";
import { londonparis, price as londonparisPrice } from "@/data/londonparis";
import { departures, price } from "@/data/plan-b";
import { trips } from "@/data/trips";
import { site } from "@/lib/site";

const agency = `${site.url}/#agency`;
/** 모든 페이지가 함께 쓰는 사이트와 여행사 정보 */
const common = [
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
];

type Text = { name: string; description: string };
type Offer = { name: string; price: number; url: string; soldOut?: true };

function trip({ name, description, path, days, offers }: Text & { path: string; days: { day: { day: number; cities: string[] }; brief: string }[]; offers: Offer[] }) {
  const url = `${site.url}${path}`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      ...common,
      {
        "@type": "TouristTrip",
        "@id": `${url}/#trip`,
        name,
        description,
        url,
        image: `${url}/opengraph-image.jpg`,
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
        offers: offers.map(({ soldOut, ...offer }) => ({
          "@type": "Offer",
          ...offer,
          priceCurrency: "KRW",
          ...(soldOut && { availability: "https://schema.org/SoldOut" }),
          seller: { "@id": agency },
        })),
      },
    ],
  };
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/** 검색 엔진이 읽는 여행 정보(schema.org). 화면에 있는 내용만 적는다. */
export const europeJsonLd = (text: Text) =>
  trip({
    ...text,
    path: "/europe",
    days: departures[0].days,
    offers: departures.map(({ id, round, start, back }) => ({ name: `${round} ${start} 출발, ${back} 귀국`, price: price.adult, url: `${site.url}/europe?date=${id}` })),
  });

export const beneluxJsonLd = (text: Text) =>
  trip({
    ...text,
    path: "/benelux",
    days: benelux.days,
    offers: [{ name: `${benelux.start} 출발, ${benelux.back} 귀국, 항공권 별도`, price: benelux.price.adult, url: `${site.url}/benelux`, soldOut: true }],
  });

export const spainJsonLd = (text: Text) => trip({ ...text, path: "/spain", days: spain.days, offers: spainDepartures.map(({ round, start, back }) => ({ name: `${round} ${start} 출발, ${back} 귀국, 항공 포함`, price: spainPrice.adult, url: `${site.url}/spain` })) });

export const londonparisJsonLd = (text: Text) =>
  trip({
    ...text,
    path: "/londonparis",
    days: londonparis.days,
    offers: londonparisPrice.groups.map(({ size, adult }) => ({ name: `${londonparis.start} 출발, ${londonparis.back} 귀국, ${size}명 기준, 항공권 별도`, price: adult, url: `${site.url}/londonparis` })),
  });

/** 첫 화면. 여행 목록을 적는다. */
export const homeJsonLd = () =>
  JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      ...common,
      {
        "@type": "ItemList",
        name: "2027년 유럽여행",
        numberOfItems: trips.length,
        itemListElement: trips.map(({ href, title, nights }, i) => ({ "@type": "ListItem", position: i + 1, name: `${title} ${nights}`, url: `${site.url}${href}` })),
      },
    ],
  }).replace(/</g, "\\u003c");
