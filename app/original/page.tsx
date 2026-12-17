import type { Metadata } from "next";
import TourPage from "@/components/TourPage";
import { site } from "@/lib/site";
import { tours } from "@/lib/tour";

const tour = tours[0];

export const metadata: Metadata = {
  title: `${site.name} 유럽 여행, 서유럽 ${tour.nights}`,
  description: `그림 속 도시를 걷는 유럽 여행. 파리, 인터라켄, 밀라노, 베네치아, 피렌체, 로마를 여행하는 ${tour.nights} 일정과 요금을 안내합니다.`,
};

/** 서유럽 8박 10일. 가장 빠른 출발일을 보여 준다. */
export default function OriginalPage() {
  return <TourPage tour={tour} />;
}
