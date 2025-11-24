import { BookingContent } from "./components/BookingContent";
import { BookingImage } from "./components/BookingImage";


export const OnlineBooking = () => {
  return (
    <div className="bg-[url('https://www.galaxycine.vn/_next/static/media/bg-icon-iphone-x.3b4bcdb7.svg')] box-border caret-transparent hidden h-full md:block">
      <div className="box-border caret-transparent max-w-none mx-auto py-12 md:max-w-[1200px]">
        <div className="box-border caret-transparent gap-x-6 grid grid-cols-[repeat(1,minmax(0px,1fr))] gap-y-6 md:grid-cols-[repeat(2,minmax(0px,1fr))]">
          <BookingImage />
          <BookingContent />
        </div>
      </div>
    </div>
  );
};
