import { MovieGrid } from "./components/MovieGrid";

export const MovieSection = () => {
  return (
    <div className="box-border caret-transparent max-w-none mx-auto pt-6 pb-12 px-4 md:max-w-[1200px]">
      <div className="items-center box-border caret-transparent gap-x-5 flex justify-between gap-y-5 w-full mb-10 md:justify-start">
        <div className="box-border caret-transparent flex">
          <div className="box-border caret-transparent hidden min-h-0 min-w-0 md:block md:min-h-[auto] md:min-w-[auto]">
            <span className="box-border caret-transparent border-sky-700 mr-2 border-l-4 border-solid"></span>
            <h1 className="text-xl font-bold box-border caret-transparent leading-[30px] uppercase mr-10">
              Phim
            </h1>
          </div>
          <div className="box-border caret-transparent flex flex-wrap">
            <div className="box-border caret-transparent w-full">
              <ul
                role="tablist"
                className="box-border caret-transparent flex flex-wrap list-none pl-0"
              >
                <li className="relative text-zinc-800 box-border caret-transparent grow text-center mr-3 -mb-px md:mr-8 hover:text-sky-700">
                  <a
                    role="tablist"
                    className="relative text-sky-700 text-sm font-bold box-border caret-transparent block leading-[21px] md:text-base md:leading-6 after:accent-auto after:border-b-sky-700 after:border-l-gray-200 after:border-r-gray-200 after:border-t-gray-200 after:box-border after:caret-transparent after:text-sky-700 after:block after:text-sm after:not-italic after:normal-nums after:font-bold after:tracking-[normal] after:leading-[21px] after:list-outside after:list-none after:pointer-events-auto after:absolute after:text-center after:indent-[0px] after:normal-case after:-translate-x-3 after:-translate-y-px after:visible after:w-6 after:border-b-2 after:border-separate after:border-solid after:left-2/4 after:top-[110%] after:font-nunito_sans after:md:text-base after:md:leading-6"
                  >
                    Đang chiếu
                  </a>
                </li>
                <li className="relative text-zinc-800 box-border caret-transparent grow text-center mr-3 -mb-px md:mr-8 hover:text-sky-700">
                  <a
                    role="tablist"
                    className="relative text-sm font-bold box-border caret-transparent block leading-[21px] opacity-50 md:text-base md:leading-6 hover:text-sky-700"
                  >
                    Sắp chiếu
                  </a>
                </li>
                <li className="relative text-zinc-800 box-border caret-transparent grow text-center -mb-px hover:text-sky-700">
                  <a
                    role="tablist"
                    className="relative text-sm font-bold box-border caret-transparent block leading-[21px] opacity-50 md:text-base md:leading-6 hover:text-sky-700"
                  >
                    Phim IMAX
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <a className="text-sky-700 text-xs box-border caret-transparent block leading-[18px] mb-[5px] md:text-base md:leading-6">
          <img
            src="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-10.svg"
            alt="Icon"
            className="text-xs caret-transparent inline-block h-3 leading-[18px] md:text-base md:h-4 md:leading-6"
          />
          <span className="text-xs box-border caret-transparent inline-block leading-[18px] ml-1 md:text-base md:leading-6">
            Toàn quốc
          </span>
        </a>
      </div>
      <div className="box-border caret-transparent">
        <div className="box-border caret-transparent">
          <MovieGrid />
          <div className="box-border caret-transparent text-center">
            <button
              type="button"
              onClick={() => window.location.href = '/phim-dang-chieu'}
              className="text-orange-500 text-sm items-center box-border caret-transparent inline-flex justify-center leading-[21px] w-40 border border-orange-400 mr-2 mb-2 px-5 py-2.5 rounded-bl rounded-br rounded-tl rounded-tr border-solid hover:text-white hover:bg-orange-400"
            >
              Xem thêm
              <img
                src="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-12.svg"
                alt="Icon"
                className="caret-transparent h-3.5 ml-2"
              />
            </button>
          </div>
        </div>
        <div className="box-border caret-transparent hidden">
          <div className="box-border caret-transparent gap-x-6 grid grid-cols-[repeat(2,minmax(0px,1fr))] gap-y-6 mb-10 md:grid-cols-[repeat(4,minmax(0px,1fr))]">
            <div className="relative box-border caret-transparent w-full">
              <div className="box-border caret-transparent">
                <div className="relative bg-white box-border caret-transparent basis-[300px] overflow-hidden rounded-[10px] border-2 border-solid border-white">
                  <img
                    alt="zootopia-2"
                    src="https://c.animaapp.com/mia11x88YzfQBE/assets/zootopia-500_1762159348935.jpg"
                    className="text-transparent aspect-[auto_300_/_500] box-border blur-0 max-w-full object-cover w-[300px]"
                  />
                  <div className="box-border caret-transparent before:accent-auto before:bg-black/40 before:box-border before:caret-transparent before:text-neutral-600 before:block before:text-base before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-6 before:list-outside before:list-disc before:pointer-events-auto before:absolute before:right-[-5px] before:text-start before:indent-[0px] before:normal-case before:visible before:px-[44.8px] before:py-3 before:border-separate before:bottom-10 before:font-nunito_sans">
                    <p className="absolute box-border caret-transparent right-[5px] bottom-10">
                      <span className="box-border caret-transparent">
                        <img
                          src="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-2.svg"
                          alt="Icon"
                          className="text-yellow-300 text-xs caret-transparent inline-block h-3 leading-[18px] mr-5"
                        />
                      </span>
                      <span className="text-white text-lg font-bold box-border caret-transparent leading-[27px]">
                        9.4
                      </span>
                    </p>
                  </div>
                </div>
              </div>
              <div className="relative text-zinc-800 font-bold box-border caret-transparent leading-[25.6px] text-left capitalize mt-2.5">
                <h3 className="box-border caret-transparent flow-root text-ellipsis overflow-hidden">
                  Phi Vụ Động Trời 2
                </h3>
              </div>
            </div>
            <div className="relative box-border caret-transparent w-full">
              <div className="box-border caret-transparent">
                <div className="relative bg-white box-border caret-transparent basis-[300px] overflow-hidden rounded-[10px] border-2 border-solid border-white">
                  <img
                    alt="quan-ky-nam"
                    src="https://c.animaapp.com/mia11x88YzfQBE/assets/quan-ky-nam-500_1763438925425.jpg"
                    className="text-transparent aspect-[auto_300_/_500] box-border blur-0 max-w-full object-cover w-[300px]"
                  />
                  <div className="box-border caret-transparent before:accent-auto before:bg-black/40 before:box-border before:caret-transparent before:text-neutral-600 before:block before:text-base before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-6 before:list-outside before:list-disc before:pointer-events-auto before:absolute before:right-[-5px] before:text-start before:indent-[0px] before:normal-case before:visible before:px-[44.8px] before:py-3 before:border-separate before:bottom-10 before:font-nunito_sans">
                    <p className="absolute box-border caret-transparent right-[5px] bottom-10">
                      <span className="box-border caret-transparent">
                        <img
                          src="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-2.svg"
                          alt="Icon"
                          className="text-yellow-300 text-xs caret-transparent inline-block h-3 leading-[18px] mr-5"
                        />
                      </span>
                      <span className="text-white text-lg font-bold box-border caret-transparent leading-[27px]">
                        8.5
                      </span>
                    </p>
                  </div>
                  <div className="absolute box-border caret-transparent right-1.5 bottom-1.5">
                    <span className="text-white text-sm font-bold items-center bg-orange-500 box-border caret-transparent inline-flex h-7 justify-center leading-[21px] text-center w-[38px] rounded-bl rounded-br rounded-tl rounded-tr">
                      T16
                    </span>
                  </div>
                </div>
              </div>
              <div className="relative text-zinc-800 font-bold box-border caret-transparent leading-[25.6px] text-left capitalize mt-2.5">
                <h3 className="box-border caret-transparent flow-root text-ellipsis overflow-hidden">
                  Quán Kỳ Nam
                </h3>
              </div>
            </div>
            <div className="relative box-border caret-transparent w-full">
              <div className="box-border caret-transparent">
                <div className="relative bg-white box-border caret-transparent basis-[300px] overflow-hidden rounded-[10px] border-2 border-solid border-white">
                  <img
                    alt="now-you-see-me-now-you-dont"
                    src="https://c.animaapp.com/mia11x88YzfQBE/assets/phi-vu-the-ky-500_1763453727457.jpg"
                    className="text-transparent aspect-[auto_300_/_500] box-border blur-0 max-w-full object-cover w-[300px]"
                  />
                  <div className="box-border caret-transparent before:accent-auto before:bg-black/40 before:box-border before:caret-transparent before:text-neutral-600 before:block before:text-base before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-6 before:list-outside before:list-disc before:pointer-events-auto before:absolute before:right-[-5px] before:text-start before:indent-[0px] before:normal-case before:visible before:px-[44.8px] before:py-3 before:border-separate before:bottom-10 before:font-nunito_sans">
                    <p className="absolute box-border caret-transparent right-[5px] bottom-10">
                      <span className="box-border caret-transparent">
                        <img
                          src="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-2.svg"
                          alt="Icon"
                          className="text-yellow-300 text-xs caret-transparent inline-block h-3 leading-[18px] mr-5"
                        />
                      </span>
                      <span className="text-white text-lg font-bold box-border caret-transparent leading-[27px]">
                        10
                      </span>
                    </p>
                  </div>
                  <div className="absolute box-border caret-transparent right-1.5 bottom-1.5">
                    <span className="text-white text-sm font-bold items-center bg-orange-500 box-border caret-transparent inline-flex h-7 justify-center leading-[21px] text-center w-[38px] rounded-bl rounded-br rounded-tl rounded-tr">
                      T13
                    </span>
                  </div>
                </div>
              </div>
              <div className="relative text-zinc-800 font-bold box-border caret-transparent leading-[25.6px] text-left capitalize mt-2.5">
                <h3 className="box-border caret-transparent flow-root text-ellipsis overflow-hidden">
                  Phi Vụ Thế Kỷ: Thoắt Ẩn Thoắt Hiện
                </h3>
              </div>
            </div>
            <div className="relative box-border caret-transparent w-full">
              <div className="box-border caret-transparent">
                <div className="relative bg-white box-border caret-transparent basis-[300px] overflow-hidden rounded-[10px] border-2 border-solid border-white">
                  <img
                    alt="100-meters"
                    src="https://c.animaapp.com/mia11x88YzfQBE/assets/100-meters-500_1763613936832.jpg"
                    className="text-transparent aspect-[auto_300_/_500] box-border blur-0 max-w-full object-cover w-[300px]"
                  />
                  <div className="box-border caret-transparent before:accent-auto before:bg-black/40 before:box-border before:caret-transparent before:text-neutral-600 before:block before:text-base before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-6 before:list-outside before:list-disc before:pointer-events-auto before:absolute before:right-[-5px] before:text-start before:indent-[0px] before:normal-case before:visible before:px-[44.8px] before:py-3 before:border-separate before:bottom-10 before:font-nunito_sans">
                    <p className="absolute box-border caret-transparent right-[5px] bottom-10">
                      <span className="box-border caret-transparent">
                        <img
                          src="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-2.svg"
                          alt="Icon"
                          className="text-yellow-300 text-xs caret-transparent inline-block h-3 leading-[18px] mr-5"
                        />
                      </span>
                      <span className="text-white text-lg font-bold box-border caret-transparent leading-[27px]">
                        9.1
                      </span>
                    </p>
                  </div>
                </div>
              </div>
              <div className="relative text-zinc-800 font-bold box-border caret-transparent leading-[25.6px] text-left capitalize mt-2.5">
                <h3 className="box-border caret-transparent flow-root text-ellipsis overflow-hidden">
                  100 Mét
                </h3>
              </div>
            </div>
            <div className="relative box-border caret-transparent w-full">
              <div className="box-border caret-transparent">
                <div className="relative bg-white box-border caret-transparent basis-[300px] overflow-hidden rounded-[10px] border-2 border-solid border-white">
                  <img
                    alt="the-cursed"
                    src="https://c.animaapp.com/mia11x88YzfQBE/assets/phien-cho-cua-quy-500_1763374215184.jpg"
                    className="text-transparent aspect-[auto_300_/_500] box-border blur-0 max-w-full object-cover w-[300px]"
                  />
                  <div className="box-border caret-transparent before:accent-auto before:bg-black/40 before:box-border before:caret-transparent before:text-neutral-600 before:block before:text-base before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-6 before:list-outside before:list-disc before:pointer-events-auto before:absolute before:right-[-5px] before:text-start before:indent-[0px] before:normal-case before:visible before:px-[44.8px] before:py-3 before:border-separate before:bottom-10 before:font-nunito_sans">
                    <p className="absolute box-border caret-transparent right-[5px] bottom-10">
                      <span className="box-border caret-transparent">
                        <img
                          src="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-2.svg"
                          alt="Icon"
                          className="text-yellow-300 text-xs caret-transparent inline-block h-3 leading-[18px] mr-5"
                        />
                      </span>
                      <span className="text-white text-lg font-bold box-border caret-transparent leading-[27px]">
                        7
                      </span>
                    </p>
                  </div>
                </div>
              </div>
              <div className="relative text-zinc-800 font-bold box-border caret-transparent leading-[25.6px] text-left capitalize mt-2.5">
                <h3 className="box-border caret-transparent flow-root text-ellipsis overflow-hidden">
                  Phiên Chợ Của Quỷ
                </h3>
              </div>
            </div>
            <div className="relative box-border caret-transparent w-full">
              <div className="box-border caret-transparent">
                <div className="relative bg-white box-border caret-transparent basis-[300px] overflow-hidden rounded-[10px] border-2 border-solid border-white">
                  <img
                    alt="my-friend-is-muderer"
                    src="https://c.animaapp.com/mia11x88YzfQBE/assets/myfriendismurderer-500_1760933428907.jpg"
                    className="text-transparent aspect-[auto_300_/_500] box-border blur-0 max-w-full object-cover w-[300px]"
                  />
                  <div className="box-border caret-transparent before:accent-auto before:bg-black/40 before:box-border before:caret-transparent before:text-neutral-600 before:block before:text-base before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-6 before:list-outside before:list-disc before:pointer-events-auto before:absolute before:right-[-5px] before:text-start before:indent-[0px] before:normal-case before:visible before:px-[44.8px] before:py-3 before:border-separate before:bottom-10 before:font-nunito_sans">
                    <p className="absolute box-border caret-transparent right-[5px] bottom-10">
                      <span className="box-border caret-transparent">
                        <img
                          src="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-2.svg"
                          alt="Icon"
                          className="text-yellow-300 text-xs caret-transparent inline-block h-3 leading-[18px] mr-5"
                        />
                      </span>
                      <span className="text-white text-lg font-bold box-border caret-transparent leading-[27px]">
                        8
                      </span>
                    </p>
                  </div>
                </div>
              </div>
              <div className="relative text-zinc-800 font-bold box-border caret-transparent leading-[25.6px] text-left capitalize mt-2.5">
                <h3 className="box-border caret-transparent flow-root text-ellipsis overflow-hidden">
                  Gangster Về Làng
                </h3>
              </div>
            </div>
            <div className="relative box-border caret-transparent w-full">
              <div className="box-border caret-transparent">
                <div className="relative bg-white box-border caret-transparent basis-[300px] overflow-hidden rounded-[10px] border-2 border-solid border-white">
                  <img
                    alt="phong-tro-ma-bau"
                    src="https://c.animaapp.com/mia11x88YzfQBE/assets/phong-tro-ma-bau-500_1760436106695.jpg"
                    className="text-transparent aspect-[auto_300_/_500] box-border blur-0 max-w-full object-cover w-[300px]"
                  />
                  <div className="box-border caret-transparent before:accent-auto before:bg-black/40 before:box-border before:caret-transparent before:text-neutral-600 before:block before:text-base before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-6 before:list-outside before:list-disc before:pointer-events-auto before:absolute before:right-[-5px] before:text-start before:indent-[0px] before:normal-case before:visible before:px-[44.8px] before:py-3 before:border-separate before:bottom-10 before:font-nunito_sans">
                    <p className="absolute box-border caret-transparent right-[5px] bottom-10">
                      <span className="box-border caret-transparent">
                        <img
                          src="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-2.svg"
                          alt="Icon"
                          className="text-yellow-300 text-xs caret-transparent inline-block h-3 leading-[18px] mr-5"
                        />
                      </span>
                      <span className="text-white text-lg font-bold box-border caret-transparent leading-[27px]">
                        7.3
                      </span>
                    </p>
                  </div>
                  <div className="absolute box-border caret-transparent right-1.5 bottom-1.5">
                    <span className="text-white text-sm font-bold items-center bg-orange-500 box-border caret-transparent inline-flex h-7 justify-center leading-[21px] text-center w-[38px] rounded-bl rounded-br rounded-tl rounded-tr">
                      T16
                    </span>
                  </div>
                </div>
              </div>
              <div className="relative text-zinc-800 font-bold box-border caret-transparent leading-[25.6px] text-left capitalize mt-2.5">
                <h3 className="box-border caret-transparent flow-root text-ellipsis overflow-hidden">
                  Phòng Trọ Ma Bầu
                </h3>
              </div>
            </div>
            <div className="relative box-border caret-transparent w-full">
              <div className="box-border caret-transparent">
                <div className="relative bg-white box-border caret-transparent basis-[300px] overflow-hidden rounded-[10px] border-2 border-solid border-white">
                  <img
                    alt="detective-conan-one-eyed-flashback"
                    src="https://c.animaapp.com/mia11x88YzfQBE/assets/conan-doc-nhan-500_1762747894532.jpg"
                    className="text-transparent aspect-[auto_300_/_500] box-border blur-0 max-w-full object-cover w-[300px]"
                  />
                  <div className="box-border caret-transparent before:accent-auto before:bg-black/40 before:box-border before:caret-transparent before:text-neutral-600 before:block before:text-base before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-6 before:list-outside before:list-disc before:pointer-events-auto before:absolute before:right-[-5px] before:text-start before:indent-[0px] before:normal-case before:visible before:px-[44.8px] before:py-3 before:border-separate before:bottom-10 before:font-nunito_sans">
                    <p className="absolute box-border caret-transparent right-[5px] bottom-10">
                      <span className="box-border caret-transparent">
                        <img
                          src="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-2.svg"
                          alt="Icon"
                          className="text-yellow-300 text-xs caret-transparent inline-block h-3 leading-[18px] mr-5"
                        />
                      </span>
                      <span className="text-white text-lg font-bold box-border caret-transparent leading-[27px]">
                        9.6
                      </span>
                    </p>
                  </div>
                  <div className="absolute box-border caret-transparent right-1.5 bottom-1.5">
                    <span className="text-white text-sm font-bold items-center bg-orange-500 box-border caret-transparent inline-flex h-7 justify-center leading-[21px] text-center w-[38px] rounded-bl rounded-br rounded-tl rounded-tr">
                      K
                    </span>
                  </div>
                </div>
              </div>
              <div className="relative text-zinc-800 font-bold box-border caret-transparent leading-[25.6px] text-left capitalize mt-2.5">
                <h3 className="box-border caret-transparent flow-root text-ellipsis overflow-hidden">
                  Phim Điện Ảnh Thám Tử Lừng Danh Conan: Dư Ảnh Của Độc Nhãn
                </h3>
              </div>
            </div>
          </div>
          <div className="box-border caret-transparent text-center">
            <a
              type="button"
              href="/phim-sap-chieu/"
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
        <div className="box-border caret-transparent hidden">
          <div className="box-border caret-transparent gap-x-6 grid grid-cols-[repeat(2,minmax(0px,1fr))] gap-y-6 mb-10 md:grid-cols-[repeat(4,minmax(0px,1fr))]">
            <div className="relative box-border caret-transparent w-full">
              <div className="box-border caret-transparent">
                <div className="relative bg-white box-border caret-transparent basis-[300px] overflow-hidden rounded-[10px] border-2 border-solid border-white">
                  <div className="absolute box-border caret-transparent z-[100] right-1 top-1">
                    <img
                      alt="Film Tag"
                      src="https://c.animaapp.com/mia11x88YzfQBE/assets/film-tag.8f085a74.png"
                      className="text-transparent aspect-[auto_34_/_62] box-border max-w-full w-[34px]"
                    />
                  </div>
                  <img
                    alt="predator-badlands"
                    src="https://c.animaapp.com/mia11x88YzfQBE/assets/predator-500_1761029949058.jpg"
                    className="text-transparent aspect-[auto_300_/_500] box-border blur-0 max-w-full object-cover w-[300px]"
                  />
                  <div className="box-border caret-transparent before:accent-auto before:bg-black/40 before:box-border before:caret-transparent before:text-neutral-600 before:block before:text-base before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-6 before:list-outside before:list-disc before:pointer-events-auto before:absolute before:right-[-5px] before:text-start before:indent-[0px] before:normal-case before:visible before:px-[44.8px] before:py-3 before:border-separate before:bottom-10 before:font-nunito_sans">
                    <p className="absolute box-border caret-transparent right-[5px] bottom-10">
                      <span className="box-border caret-transparent">
                        <img
                          src="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-2.svg"
                          alt="Icon"
                          className="text-yellow-300 text-xs caret-transparent inline-block h-3 leading-[18px] mr-5"
                        />
                      </span>
                      <span className="text-white text-lg font-bold box-border caret-transparent leading-[27px]">
                        9.3
                      </span>
                    </p>
                  </div>
                  <div className="absolute box-border caret-transparent right-1.5 bottom-1.5">
                    <span className="text-white text-sm font-bold items-center bg-orange-500 box-border caret-transparent inline-flex h-7 justify-center leading-[21px] text-center w-[38px] rounded-bl rounded-br rounded-tl rounded-tr">
                      T16
                    </span>
                  </div>
                </div>
              </div>
              <div className="relative text-zinc-800 font-bold box-border caret-transparent leading-[25.6px] text-left capitalize mt-2.5">
                <h3 className="box-border caret-transparent flow-root text-ellipsis overflow-hidden">
                  Predator: Badlands
                </h3>
              </div>
            </div>
            <div className="relative box-border caret-transparent w-full">
              <div className="box-border caret-transparent">
                <div className="relative bg-white box-border caret-transparent basis-[300px] overflow-hidden rounded-[10px] border-2 border-solid border-white">
                  <div className="absolute box-border caret-transparent z-[100] right-1 top-1">
                    <img
                      alt="Film Tag"
                      src="https://c.animaapp.com/mia11x88YzfQBE/assets/film-tag.8f085a74.png"
                      className="text-transparent aspect-[auto_34_/_62] box-border max-w-full w-[34px]"
                    />
                  </div>
                  <img
                    alt="zootopia-2"
                    src="https://c.animaapp.com/mia11x88YzfQBE/assets/zootopia-500_1762159348935.jpg"
                    className="text-transparent aspect-[auto_300_/_500] box-border blur-0 max-w-full object-cover w-[300px]"
                  />
                  <div className="box-border caret-transparent before:accent-auto before:bg-black/40 before:box-border before:caret-transparent before:text-neutral-600 before:block before:text-base before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-6 before:list-outside before:list-disc before:pointer-events-auto before:absolute before:right-[-5px] before:text-start before:indent-[0px] before:normal-case before:visible before:px-[44.8px] before:py-3 before:border-separate before:bottom-10 before:font-nunito_sans">
                    <p className="absolute box-border caret-transparent right-[5px] bottom-10">
                      <span className="box-border caret-transparent">
                        <img
                          src="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-2.svg"
                          alt="Icon"
                          className="text-yellow-300 text-xs caret-transparent inline-block h-3 leading-[18px] mr-5"
                        />
                      </span>
                      <span className="text-white text-lg font-bold box-border caret-transparent leading-[27px]">
                        9.4
                      </span>
                    </p>
                  </div>
                </div>
              </div>
              <div className="relative text-zinc-800 font-bold box-border caret-transparent leading-[25.6px] text-left capitalize mt-2.5">
                <h3 className="box-border caret-transparent flow-root text-ellipsis overflow-hidden">
                  Zootopia 2
                </h3>
              </div>
            </div>
            <div className="relative box-border caret-transparent w-full">
              <div className="box-border caret-transparent">
                <div className="relative bg-white box-border caret-transparent basis-[300px] overflow-hidden rounded-[10px] border-2 border-solid border-white">
                  <div className="absolute box-border caret-transparent z-[100] right-1 top-1">
                    <img
                      alt="Film Tag"
                      src="https://c.animaapp.com/mia11x88YzfQBE/assets/film-tag.8f085a74.png"
                      className="text-transparent aspect-[auto_34_/_62] box-border max-w-full w-[34px]"
                    />
                  </div>
                  <img
                    alt="wicked-2"
                    src="https://c.animaapp.com/mia11x88YzfQBE/assets/wicked-2-500_1762335948066.jpg"
                    className="text-transparent aspect-[auto_300_/_500] box-border blur-0 max-w-full object-cover w-[300px]"
                  />
                  <div className="box-border caret-transparent before:accent-auto before:bg-black/40 before:box-border before:caret-transparent before:text-neutral-600 before:block before:text-base before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-6 before:list-outside before:list-disc before:pointer-events-auto before:absolute before:right-[-5px] before:text-start before:indent-[0px] before:normal-case before:visible before:px-[44.8px] before:py-3 before:border-separate before:bottom-10 before:font-nunito_sans">
                    <p className="absolute box-border caret-transparent right-[5px] bottom-10">
                      <span className="box-border caret-transparent">
                        <img
                          src="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-2.svg"
                          alt="Icon"
                          className="text-yellow-300 text-xs caret-transparent inline-block h-3 leading-[18px] mr-5"
                        />
                      </span>
                      <span className="text-white text-lg font-bold box-border caret-transparent leading-[27px]">
                        9.2
                      </span>
                    </p>
                  </div>
                  <div className="absolute box-border caret-transparent right-1.5 bottom-1.5">
                    <span className="text-white text-sm font-bold items-center bg-orange-500 box-border caret-transparent inline-flex h-7 justify-center leading-[21px] text-center w-[38px] rounded-bl rounded-br rounded-tl rounded-tr">
                      K
                    </span>
                  </div>
                </div>
              </div>
              <div className="relative text-zinc-800 font-bold box-border caret-transparent leading-[25.6px] text-left capitalize mt-2.5">
                <h3 className="box-border caret-transparent flow-root text-ellipsis overflow-hidden">
                  Wicked 2: For Good
                </h3>
              </div>
            </div>
            <div className="relative box-border caret-transparent w-full">
              <div className="box-border caret-transparent">
                <div className="relative bg-white box-border caret-transparent basis-[300px] overflow-hidden rounded-[10px] border-2 border-solid border-white">
                  <img
                    alt="the-running-man"
                    src="https://c.animaapp.com/mia11x88YzfQBE/assets/trm-500_1761536525591.jpg"
                    className="text-transparent aspect-[auto_300_/_500] box-border blur-0 max-w-full object-cover w-[300px]"
                  />
                  <div className="box-border caret-transparent before:accent-auto before:bg-black/40 before:box-border before:caret-transparent before:text-neutral-600 before:block before:text-base before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-6 before:list-outside before:list-disc before:pointer-events-auto before:absolute before:right-[-5px] before:text-start before:indent-[0px] before:normal-case before:visible before:px-[44.8px] before:py-3 before:border-separate before:bottom-10 before:font-nunito_sans">
                    <p className="absolute box-border caret-transparent right-[5px] bottom-10">
                      <span className="box-border caret-transparent">
                        <img
                          src="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-2.svg"
                          alt="Icon"
                          className="text-yellow-300 text-xs caret-transparent inline-block h-3 leading-[18px] mr-5"
                        />
                      </span>
                      <span className="text-white text-lg font-bold box-border caret-transparent leading-[27px]">
                        7
                      </span>
                    </p>
                  </div>
                  <div className="absolute box-border caret-transparent right-1.5 bottom-1.5">
                    <span className="text-white text-sm font-bold items-center bg-orange-500 box-border caret-transparent inline-flex h-7 justify-center leading-[21px] text-center w-[38px] rounded-bl rounded-br rounded-tl rounded-tr">
                      T18
                    </span>
                  </div>
                </div>
              </div>
              <div className="relative text-zinc-800 font-bold box-border caret-transparent leading-[25.6px] text-left capitalize mt-2.5">
                <h3 className="box-border caret-transparent flow-root text-ellipsis overflow-hidden">
                  The Running Man
                </h3>
              </div>
            </div>
            <div className="relative box-border caret-transparent w-full">
              <div className="box-border caret-transparent">
                <div className="relative bg-white box-border caret-transparent basis-[300px] overflow-hidden rounded-[10px] border-2 border-solid border-white">
                  <img
                    alt="avatar-fire-and-ash"
                    src="https://c.animaapp.com/mia11x88YzfQBE/assets/avatar-fire-and-ash-2_1763629183877.jpg"
                    className="text-transparent aspect-[auto_300_/_500] box-border blur-0 max-w-full object-cover w-[300px]"
                  />
                  <div className="box-border caret-transparent before:accent-auto before:bg-black/40 before:box-border before:caret-transparent before:text-neutral-600 before:block before:text-base before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-6 before:list-outside before:list-disc before:pointer-events-auto before:absolute before:right-[-5px] before:text-start before:indent-[0px] before:normal-case before:visible before:px-[44.8px] before:py-3 before:border-separate before:bottom-10 before:font-nunito_sans">
                    <p className="absolute box-border caret-transparent right-[5px] bottom-10">
                      <span className="box-border caret-transparent">
                        <img
                          src="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-2.svg"
                          alt="Icon"
                          className="text-yellow-300 text-xs caret-transparent inline-block h-3 leading-[18px] mr-5"
                        />
                      </span>
                      <span className="text-white text-lg font-bold box-border caret-transparent leading-[27px]">
                        9.4
                      </span>
                    </p>
                  </div>
                </div>
              </div>
              <div className="relative text-zinc-800 font-bold box-border caret-transparent leading-[25.6px] text-left capitalize mt-2.5">
                <h3 className="box-border caret-transparent flow-root text-ellipsis overflow-hidden">
                  Avatar: Fire And Ash
                </h3>
              </div>
            </div>
            <div className="relative box-border caret-transparent w-full">
              <div className="box-border caret-transparent">
                <div className="relative bg-white box-border caret-transparent basis-[300px] overflow-hidden rounded-[10px] border-2 border-solid border-white">
                  <img
                    alt="project-hail-mary"
                    src="https://c.animaapp.com/mia11x88YzfQBE/assets/project-mary-500_1753848924810.jpg"
                    className="text-transparent aspect-[auto_300_/_500] box-border blur-0 max-w-full object-cover w-[300px]"
                  />
                  <div className="box-border caret-transparent before:accent-auto before:bg-black/40 before:box-border before:caret-transparent before:text-neutral-600 before:block before:text-base before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-6 before:list-outside before:list-disc before:pointer-events-auto before:absolute before:right-[-5px] before:text-start before:indent-[0px] before:normal-case before:visible before:px-[44.8px] before:py-3 before:border-separate before:bottom-10 before:font-nunito_sans">
                    <p className="absolute box-border caret-transparent right-[5px] bottom-10">
                      <span className="box-border caret-transparent">
                        <img
                          src="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-2.svg"
                          alt="Icon"
                          className="text-yellow-300 text-xs caret-transparent inline-block h-3 leading-[18px] mr-5"
                        />
                      </span>
                      <span className="text-white text-lg font-bold box-border caret-transparent leading-[27px]">
                        8.5
                      </span>
                    </p>
                  </div>
                </div>
              </div>
              <div className="relative text-zinc-800 font-bold box-border caret-transparent leading-[25.6px] text-left capitalize mt-2.5">
                <h3 className="box-border caret-transparent flow-root text-ellipsis overflow-hidden">
                  Project Hail Mary
                </h3>
              </div>
            </div>
            <div className="relative box-border caret-transparent w-full">
              <div className="box-border caret-transparent">
                <div className="relative bg-white box-border caret-transparent basis-[300px] overflow-hidden rounded-[10px] border-2 border-solid border-white">
                  <img
                    alt="mortal-kombat-ii"
                    src="https://c.animaapp.com/mia11x88YzfQBE/assets/mortal-kombat-500_1757909784096.jpg"
                    className="text-transparent aspect-[auto_300_/_500] box-border blur-0 max-w-full object-cover w-[300px]"
                  />
                  <div className="box-border caret-transparent before:accent-auto before:bg-black/40 before:box-border before:caret-transparent before:text-neutral-600 before:block before:text-base before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-6 before:list-outside before:list-disc before:pointer-events-auto before:absolute before:right-[-5px] before:text-start before:indent-[0px] before:normal-case before:visible before:px-[44.8px] before:py-3 before:border-separate before:bottom-10 before:font-nunito_sans">
                    <p className="absolute box-border caret-transparent right-[5px] bottom-10">
                      <span className="box-border caret-transparent">
                        <img
                          src="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-2.svg"
                          alt="Icon"
                          className="text-yellow-300 text-xs caret-transparent inline-block h-3 leading-[18px] mr-5"
                        />
                      </span>
                      <span className="text-white text-lg font-bold box-border caret-transparent leading-[27px]">
                        9
                      </span>
                    </p>
                  </div>
                </div>
              </div>
              <div className="relative text-zinc-800 font-bold box-border caret-transparent leading-[25.6px] text-left capitalize mt-2.5">
                <h3 className="box-border caret-transparent flow-root text-ellipsis overflow-hidden">
                  Mortal Kombat II
                </h3>
              </div>
            </div>
            <div className="relative box-border caret-transparent w-full">
              <div className="box-border caret-transparent">
                <div className="relative bg-white box-border caret-transparent basis-[300px] overflow-hidden rounded-[10px] border-2 border-solid border-white">
                  <img
                    alt="the-odyssey"
                    src="https://c.animaapp.com/mia11x88YzfQBE/assets/the-odyssey-500_1753081674703.jpg"
                    className="text-transparent aspect-[auto_300_/_500] box-border blur-0 max-w-full object-cover w-[300px]"
                  />
                  <div className="box-border caret-transparent before:accent-auto before:bg-black/40 before:box-border before:caret-transparent before:text-neutral-600 before:block before:text-base before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-6 before:list-outside before:list-disc before:pointer-events-auto before:absolute before:right-[-5px] before:text-start before:indent-[0px] before:normal-case before:visible before:px-[44.8px] before:py-3 before:border-separate before:bottom-10 before:font-nunito_sans">
                    <p className="absolute box-border caret-transparent right-[5px] bottom-10">
                      <span className="box-border caret-transparent">
                        <img
                          src="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-2.svg"
                          alt="Icon"
                          className="text-yellow-300 text-xs caret-transparent inline-block h-3 leading-[18px] mr-5"
                        />
                      </span>
                      <span className="text-white text-lg font-bold box-border caret-transparent leading-[27px]">
                        8.8
                      </span>
                    </p>
                  </div>
                </div>
              </div>
              <div className="relative text-zinc-800 font-bold box-border caret-transparent leading-[25.6px] text-left capitalize mt-2.5">
                <h3 className="box-border caret-transparent flow-root text-ellipsis overflow-hidden">
                  The Odyssey
                </h3>
              </div>
            </div>
          </div>
          <div className="box-border caret-transparent text-center">
            <a
              type="button"
              href="/phim-imax/"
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
