import { DesktopCarousel } from "./components/DesktopCarousel";
import { MobileCarousel } from "./components/MobileCarousel";
import { QuickBooking } from "./components/QuickBooking";

export const HeroCarousel = () => {
  return (
    <div className="relative box-border caret-transparent py-0 md:pt-[25px] md:pb-[50px]">
      <div className="box-border caret-transparent w-full overflow-hidden">
        <DesktopCarousel />
        <MobileCarousel />
      </div>
      <QuickBooking />
    </div>
  );
};
