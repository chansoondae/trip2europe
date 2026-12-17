import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TourPage from "@/components/TourPage";
import { site } from "@/lib/site";
import { findTour, idOf, longDate, tours } from "@/lib/tour";

export const dynamicParams = false;
export const generateStaticParams = () => tours.map((tour) => ({ date: idOf(tour) }));

export async function generateMetadata({ params }: PageProps<"/original/[date]">): Promise<Metadata> {
  const tour = findTour((await params).date);
  if (!tour) return {};
  const departure = longDate(tour.days[0].date);
  return {
    title: `${site.name} 유럽 여행, 서유럽 ${tour.nights} ${departure} 출발`,
    description: `${departure}에 떠나는 유럽 여행. 파리, 인터라켄, 밀라노, 베네치아, 피렌체, 로마를 여행하는 ${tour.nights} 일정과 요금을 안내합니다.`,
  };
}

export default async function DeparturePage({ params }: PageProps<"/original/[date]">) {
  const tour = findTour((await params).date);
  if (!tour) notFound();
  return <TourPage tour={tour} />;
}
