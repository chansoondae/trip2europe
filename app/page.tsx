import TourPage from "@/components/TourPage";
import { tours } from "@/lib/tour";

/** 첫 화면은 가장 빠른 출발일을 보여 준다. */
export default function Home() {
  return <TourPage tour={tours[0]} />;
}
