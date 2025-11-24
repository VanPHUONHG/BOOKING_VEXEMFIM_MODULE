import { ArticleGrid } from "./components/ArticleGrid";

export const CinemaCorner = () => {
  return (
    <div className="box-border caret-transparent max-w-none mx-auto px-4 py-8 md:max-w-[1200px] md:py-12">
      <div className="box-border caret-transparent text-start md:text-center">
        <div className="items-center box-border caret-transparent flex justify-between text-start w-full mb-10 md:text-center">
          <div className="items-center box-border caret-transparent flex text-start md:text-center">
            <div className="box-border caret-transparent hidden min-h-0 min-w-0 text-start md:block md:min-h-[auto] md:min-w-[auto] md:text-center">
              <span className="box-border caret-transparent text-start border-sky-700 mr-2 border-l-4 border-solid md:text-center"></span>
              <h1 className="text-xl font-bold box-border caret-transparent leading-[30px] text-start uppercase mr-10 md:text-center">
                Góc điện ảnh
              </h1>
            </div>
            <div className="box-border caret-transparent flex flex-wrap text-start md:text-center">
              <ul
                role="tablist"
                className="box-border caret-transparent flex flex-wrap list-none text-start pl-0 md:text-center"
              >
                <li className="relative box-border caret-transparent grow text-center mr-6 -mb-px md:mr-8">
                  <span
                    role="tablist"
                    className="text-sky-700 font-bold box-border caret-transparent block after:accent-auto after:border-b-sky-700 after:border-l-gray-200 after:border-r-gray-200 after:border-t-gray-200 after:box-border after:caret-transparent after:text-sky-700 after:block after:text-base after:not-italic after:normal-nums after:font-bold after:tracking-[normal] after:leading-6 after:list-outside after:list-none after:pointer-events-auto after:absolute after:text-center after:indent-[0px] after:normal-case after:-translate-x-3 after:-translate-y-px after:visible after:w-6 after:border-b-2 after:border-separate after:border-solid after:left-2/4 after:top-[110%] after:font-nunito_sans"
                  >
                    Bình luận phim
                  </span>
                </li>
                <li className="relative box-border caret-transparent grow text-center -mb-px">
                  <span
                    role="tablist"
                    className="text-zinc-800 font-bold box-border caret-transparent block opacity-50 hover:text-sky-700"
                  >
                    Blog điện ảnh
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="box-border caret-transparent text-start mt-8 md:text-center">
          <ArticleGrid />
          <div className="box-border caret-transparent text-center mt-7">
            <a
              type="button"
              href="/binh-luan-phim/"
              className="text-orange-500 text-sm items-center box-border caret-transparent inline-flex justify-center leading-[21px] w-40 border border-orange-400 mr-2 mb-2 px-5 py-2.5 rounded-bl rounded-br rounded-tl rounded-tr border-solid hover:text-white hover:bg-orange-400"
            >
              Xem thêm
              <img
                src="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-12.svg"
                alt="Icon"
                className="caret-transparent h-3.5 ml-2"
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
