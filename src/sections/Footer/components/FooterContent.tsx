import { FooterColumns } from "./FooterColumns";

export const FooterContent = () => {
  return (
    <div className="box-border caret-transparent max-w-none mx-auto px-4 md:max-w-[1200px]">
      <div className="box-border caret-transparent py-8">
        <FooterColumns />
      </div>
      <div className="border-b-gray-200 border-l-gray-200 border-r-gray-200 border-t-stone-300 box-border caret-transparent py-5 border-t-2 border-solid">
        <div className="items-center box-border caret-transparent gap-x-5 flex justify-start justify-items-start gap-y-5">
          <div className="box-border caret-transparent">
            <img
              alt="Galaxy - Cinema"
              src="https://c.animaapp.com/mia11x88YzfQBE/assets/glx-footer.svg"
              className="text-transparent aspect-[auto_94_/_42] box-border max-w-full w-[94px]"
            />
          </div>
          <div className="text-stone-300 box-border caret-transparent">
            <h3 className="text-lg font-semibold box-border caret-transparent leading-[27px]">
              CÔNG TY CỔ PHẦN PHIM THIÊN NGÂN
            </h3>
            <p className="text-neutral-400 text-xs box-border caret-transparent leading-[18px]">
              MST: 0101595681
            </p>
            <p className="text-neutral-400 text-xs box-border caret-transparent leading-[18px]">
              3/9 Võ Văn Tần, Phường Xuân Hòa, Thành phố Hồ Chí Minh, Việt Nam
            </p>
            <p className="text-neutral-400 text-xs box-border caret-transparent leading-[18px]">
              <img
                src="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-18.svg"
                alt="Icon"
                className="caret-transparent inline-block h-3"
              />
              :
              <a
                href="tel://028.39.333.303"
                className="box-border caret-transparent hover:text-orange-500"
              >
                028.39.333.303
              </a>
              -{" "}
              <img
                src="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-19.svg"
                alt="Icon"
                className="caret-transparent inline-block h-3"
              />
              :
              <a
                href="tel://19002224"
                className="box-border caret-transparent hover:text-orange-500"
              >
                19002224 (9:00 - 22:00)
              </a>
              -{" "}
              <img
                src="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-20.svg"
                alt="Icon"
                className="caret-transparent inline-block h-3"
              />
              :
              <a
                href="mailto://hotro@galaxystudio.vn"
                className="box-border caret-transparent hover:text-orange-500"
              >
                hotro@galaxystudio.vn
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
