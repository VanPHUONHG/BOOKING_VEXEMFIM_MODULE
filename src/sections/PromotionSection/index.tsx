import { PromotionCarousel } from "./components/PromotionCarousel";

export const PromotionSection = () => {
  return (
    <div className="box-border caret-transparent max-w-none mx-auto px-4 py-0 md:max-w-[1200px] md:py-12">
      <div className="items-center box-border caret-transparent flex justify-between w-full mb-10">
        <div className="items-center box-border caret-transparent flex">
          <div className="box-border caret-transparent hidden min-h-0 min-w-0 md:block md:min-h-[auto] md:min-w-[auto]">
            <span className="box-border caret-transparent border-sky-700 mr-2 border-l-4 border-solid"></span>
            <h1 className="text-xl font-bold box-border caret-transparent leading-[30px] uppercase mr-10">
              Tin khuyến mãi
            </h1>
          </div>
        </div>
      </div>
      <PromotionCarousel />
    </div>
  );
};
