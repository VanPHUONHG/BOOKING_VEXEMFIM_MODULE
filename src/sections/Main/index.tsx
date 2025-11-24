import { CinemaCorner } from "../CinemaCorner";
import { HeroCarousel } from "../HeroCarousel";
import { HomeContent } from "../HomeContent";
import { MovieSection } from "../MovieSection";
import { OnlineBooking } from "../OnlineBooking";
import { PromotionSection } from "../PromotionSection";


export const Main = () => {
  return (
    <main className="box-border caret-transparent min-h-[1000px]">
      <HeroCarousel />
      <MovieSection />
      <div className="border-b-zinc-100 border-l-gray-200 border-r-gray-200 border-t-gray-200 box-border caret-transparent scale-y-[-1px] border-b-[6px] border-solid"></div>
      <CinemaCorner />
      <div className="border-b-zinc-100 border-l-gray-200 border-r-gray-200 border-t-gray-200 box-border caret-transparent scale-y-[-1px] border-b-[6px] border-solid"></div>
      <PromotionSection />
      <OnlineBooking />
      <div className="border-b-zinc-100 border-l-gray-200 border-r-gray-200 border-t-gray-200 box-border caret-transparent scale-y-[-1px] border-b-[6px] border-solid"></div>
      <HomeContent />
    </main>
  );
};
