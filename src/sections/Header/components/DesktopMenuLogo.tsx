import { useNavigate } from "react-router-dom";

export const DesktopMenuLogo = () => {
  const navigate = useNavigate();

  return (
    <div className="items-center box-border caret-transparent hidden grow justify-center min-h-0 min-w-0 md:flex md:min-h-[auto] md:min-w-[auto]">
      <div
        onClick={() => navigate('/booking')}
        className="box-border caret-transparent hidden min-h-0 min-w-0 mr-4 md:block md:min-h-[auto] md:min-w-[auto] cursor-pointer"
      >
        <img
          alt="Ticket"
          src="https://c.animaapp.com/mia11x88YzfQBE/assets/btn-ticket.42d72c96.webp"
          className="text-transparent aspect-[auto_112_/_36] box-border blur-0 h-[27px] max-w-min object-cover w-[84px] md:h-9 md:w-28"
        />
      </div>
      <div className="relative box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto] group">
        <div className="box-border caret-transparent text-left px-3 hover:text-orange-500 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
          <div className="text-neutral-600 text-sm items-center box-border caret-transparent flex justify-between leading-[21px] pr-5 py-7 md:text-orange-500 md:pr-0 hover:text-orange-500 cursor-pointer">
            Phim
            <span className="text-neutral-500 text-[10px] box-border caret-transparent block leading-[15px] md:hidden hover:text-neutral-600 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
              <i className="italic box-border caret-transparent hover:text-neutral-500 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid"></i>
            </span>
            <span className="text-neutral-500 text-[10px] box-border caret-transparent hidden leading-[15px] min-h-0 min-w-0 ml-0 md:text-orange-500 md:block md:min-h-[auto] md:min-w-[auto] md:ml-2 hover:text-orange-500 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
              <img
                src="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-1.svg"
                alt="Icon"
                className="text-neutral-500 caret-transparent inline-block h-2.5 md:text-orange-500"
              />
            </span>
          </div>
          <div className="absolute text-neutral-600 box-border caret-transparent left-[-45px] z-[800] top-[65px] md:text-orange-500 hover:text-orange-500 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid hidden group-hover:hidden">
            <div className="text-neutral-600 bg-white shadow-[rgba(0,0,0,0.08)_0px_6px_16px_0px,rgba(0,0,0,0.12)_0px_3px_6px_-4px,rgba(0,0,0,0.05)_0px_9px_28px_8px] box-border caret-transparent min-w-[250px] border px-6 py-4 rounded-bl rounded-br rounded-tl rounded-tr border-solid border-white md:text-orange-500 hover:text-neutral-700 hover:bg-neutral-100 hover:shadow-[rgba(0,0,0,0.08)_0px_6px_16px_0px,rgba(0,0,0,0.12)_0px_3px_6px_-4px,rgba(0,0,0,0.05)_0px_9px_28px_8px] hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border hover:rounded-bl hover:rounded-br hover:rounded-tl hover:rounded-tr hover:border-solid hover:border-neutral-100">
              <div className="box-border caret-transparent hover:text-neutral-600 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
                <div className="box-border caret-transparent hover:text-neutral-600 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
                  <span className="box-border caret-transparent border-sky-700 border-l-4 border-solid hover:text-neutral-600 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-sky-800 hover:rounded-none hover:border-l-104 hover:border-r-0 hover:border-y-0 hover:border-solid"></span>
                  <a
                    type="button"
                    href="/phim-dang-chieu/"
                    className="text-zinc-800 box-border caret-transparent uppercase pl-2 hover:text-orange-500"
                  >
                    Phim đang chiếu
                  </a>
                </div>
                <ul className="box-border caret-transparent gap-x-7 flex justify-between list-none gap-y-7 pl-0 hover:text-neutral-600 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
                  <li className="text-black text-sm box-border caret-transparent leading-[21px] py-2 hover:text-neutral-900 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
                    <div className="relative box-border caret-transparent inline-block max-w-full text-nowrap w-[140px] hover:text-black hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
                      <div className="box-border caret-transparent inline-block max-w-full text-nowrap overflow-hidden rounded-bl rounded-br rounded-tl rounded-tr">
                        <div className="relative box-border caret-transparent max-w-full object-cover text-nowrap rounded-bl rounded-br rounded-tl rounded-tr">
                          <a
                            href="/dat-ve/cuoi-vo-cho-cha/"
                            className="box-border caret-transparent text-nowrap"
                          >
                            <img
                              alt="cuoi-vo-cho-cha"
                              src="https://c.animaapp.com/mia11x88YzfQBE/assets/cuoi-vo-cho-cha-500_1761896461576.jpg"
                              className="text-transparent aspect-[auto_140_/_200] box-border blur-0 max-w-full object-cover text-nowrap w-[140px]"
                            />
                          </a>
                          <div className="box-border caret-transparent text-nowrap before:accent-auto before:bg-black/40 before:box-border before:caret-transparent before:text-black before:block before:text-sm before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-[21px] before:list-outside before:list-none before:pointer-events-auto before:absolute before:right-[-5px] before:text-left before:indent-[0px] before:normal-case before:text-nowrap before:visible before:px-[44.8px] before:py-3 before:border-separate before:bottom-10 before:font-nunito_sans">
                            <p className="absolute box-border caret-transparent text-nowrap right-[5px] bottom-10">
                              <span className="box-border caret-transparent text-nowrap">
                                <img
                                  src="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-2.svg"
                                  alt="Icon"
                                  className="text-yellow-300 text-xs caret-transparent inline-block h-3 leading-[18px] text-nowrap mr-5"
                                />
                              </span>
                              <span className="text-white text-lg font-bold box-border caret-transparent leading-[27px] text-nowrap">
                                9.1
                              </span>
                            </p>
                          </div>
                          <div className="absolute box-border caret-transparent text-nowrap right-1.5 bottom-1.5">
                            <span className="text-white font-bold bg-orange-500 box-border caret-transparent text-nowrap px-1 py-0.5 rounded-bl rounded-br rounded-tl rounded-tr">
                              T13
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="relative text-zinc-800 text-base font-bold box-border caret-transparent leading-[25.6px] capitalize text-nowrap w-32 mt-2">
                        <a
                          type="button"
                          href="/dat-ve/cuoi-vo-cho-cha/"
                          className="text-sm font-semibold box-border caret-transparent flow-root text-ellipsis w-[140px] overflow-hidden"
                        >
                          Cưới Vợ Cho Cha
                        </a>
                      </div>
                    </div>
                  </li>
                  <li className="text-black text-sm box-border caret-transparent leading-[21px] py-2 hover:text-neutral-900 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
                    <div className="relative box-border caret-transparent inline-block max-w-full text-nowrap w-[140px] hover:text-black hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
                      <div className="box-border caret-transparent inline-block max-w-full text-nowrap overflow-hidden rounded-bl rounded-br rounded-tl rounded-tr">
                        <div className="relative box-border caret-transparent max-w-full object-cover text-nowrap rounded-bl rounded-br rounded-tl rounded-tr">
                          <a
                            href="/dat-ve/truy-tim-long-dien-huong/"
                            className="box-border caret-transparent text-nowrap"
                          >
                            <img
                              alt="truy-tim-long-dien-huong"
                              src="https://c.animaapp.com/mia11x88YzfQBE/assets/long-dien-huong-500_1763018944757.jpg"
                              className="text-transparent aspect-[auto_140_/_200] box-border blur-0 max-w-full object-cover text-nowrap w-[140px]"
                            />
                          </a>
                          <div className="box-border caret-transparent text-nowrap before:accent-auto before:bg-black/40 before:box-border before:caret-transparent before:text-black before:block before:text-sm before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-[21px] before:list-outside before:list-none before:pointer-events-auto before:absolute before:right-[-5px] before:text-left before:indent-[0px] before:normal-case before:text-nowrap before:visible before:px-[44.8px] before:py-3 before:border-separate before:bottom-10 before:font-nunito_sans">
                            <p className="absolute box-border caret-transparent text-nowrap right-[5px] bottom-10">
                              <span className="box-border caret-transparent text-nowrap">
                                <img
                                  src="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-2.svg"
                                  alt="Icon"
                                  className="text-yellow-300 text-xs caret-transparent inline-block h-3 leading-[18px] text-nowrap mr-5"
                                />
                              </span>
                              <span className="text-white text-lg font-bold box-border caret-transparent leading-[27px] text-nowrap">
                                9.8
                              </span>
                            </p>
                          </div>
                          <div className="absolute box-border caret-transparent text-nowrap right-1.5 bottom-1.5">
                            <span className="text-white font-bold bg-orange-500 box-border caret-transparent text-nowrap px-1 py-0.5 rounded-bl rounded-br rounded-tl rounded-tr">
                              T16
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="relative text-zinc-800 text-base font-bold box-border caret-transparent leading-[25.6px] capitalize text-nowrap w-32 mt-2">
                        <a
                          type="button"
                          href="/dat-ve/truy-tim-long-dien-huong/"
                          className="text-sm font-semibold box-border caret-transparent flow-root text-ellipsis w-[140px] overflow-hidden"
                        >
                          Truy Tìm Long Diên Hương
                        </a>
                      </div>
                    </div>
                  </li>
                  <li className="text-black text-sm box-border caret-transparent leading-[21px] py-2 hover:text-neutral-900 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
                    <div className="relative box-border caret-transparent inline-block max-w-full text-nowrap w-[140px] hover:text-black hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
                      <div className="box-border caret-transparent inline-block max-w-full text-nowrap overflow-hidden rounded-bl rounded-br rounded-tl rounded-tr">
                        <div className="relative box-border caret-transparent max-w-full object-cover text-nowrap rounded-bl rounded-br rounded-tl rounded-tr">
                          <a
                            href="/dat-ve/the-first-ride/"
                            className="box-border caret-transparent text-nowrap"
                          >
                            <img
                              alt="the-first-ride"
                              src="https://c.animaapp.com/mia11x88YzfQBE/assets/anh-trai-say-xe-500_1762403106670.jpg"
                              className="text-transparent aspect-[auto_140_/_200] box-border blur-0 max-w-full object-cover text-nowrap w-[140px]"
                            />
                          </a>
                          <div className="box-border caret-transparent text-nowrap before:accent-auto before:bg-black/40 before:box-border before:caret-transparent before:text-black before:block before:text-sm before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-[21px] before:list-outside before:list-none before:pointer-events-auto before:absolute before:right-[-5px] before:text-left before:indent-[0px] before:normal-case before:text-nowrap before:visible before:px-[44.8px] before:py-3 before:border-separate before:bottom-10 before:font-nunito_sans">
                            <p className="absolute box-border caret-transparent text-nowrap right-[5px] bottom-10">
                              <span className="box-border caret-transparent text-nowrap">
                                <img
                                  src="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-2.svg"
                                  alt="Icon"
                                  className="text-yellow-300 text-xs caret-transparent inline-block h-3 leading-[18px] text-nowrap mr-5"
                                />
                              </span>
                              <span className="text-white text-lg font-bold box-border caret-transparent leading-[27px] text-nowrap">
                                8.9
                              </span>
                            </p>
                          </div>
                          <div className="absolute box-border caret-transparent text-nowrap right-1.5 bottom-1.5">
                            <span className="text-white font-bold bg-orange-500 box-border caret-transparent text-nowrap px-1 py-0.5 rounded-bl rounded-br rounded-tl rounded-tr">
                              T16
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="relative text-zinc-800 text-base font-bold box-border caret-transparent leading-[25.6px] capitalize text-nowrap w-32 mt-2">
                        <a
                          type="button"
                          href="/dat-ve/the-first-ride/"
                          className="text-sm font-semibold box-border caret-transparent flow-root text-ellipsis w-[140px] overflow-hidden"
                        >
                          Anh Trai Say Xe
                        </a>
                      </div>
                    </div>
                  </li>
                  <li className="text-black text-sm box-border caret-transparent leading-[21px] py-2 hover:text-neutral-900 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
                    <div className="relative box-border caret-transparent inline-block max-w-full text-nowrap w-[140px] hover:text-black hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
                      <div className="box-border caret-transparent inline-block max-w-full text-nowrap overflow-hidden rounded-bl rounded-br rounded-tl rounded-tr">
                        <div className="relative box-border caret-transparent max-w-full object-cover text-nowrap rounded-bl rounded-br rounded-tl rounded-tr">
                          <a
                            href="/dat-ve/wicked-2/"
                            className="box-border caret-transparent text-nowrap"
                          >
                            <img
                              alt="wicked-2"
                              src="https://c.animaapp.com/mia11x88YzfQBE/assets/wicked-2-500_1762335948066.jpg"
                              className="text-transparent aspect-[auto_140_/_200] box-border blur-0 max-w-full object-cover text-nowrap w-[140px]"
                            />
                          </a>
                          <div className="box-border caret-transparent text-nowrap before:accent-auto before:bg-black/40 before:box-border before:caret-transparent before:text-black before:block before:text-sm before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-[21px] before:list-outside before:list-none before:pointer-events-auto before:absolute before:right-[-5px] before:text-left before:indent-[0px] before:normal-case before:text-nowrap before:visible before:px-[44.8px] before:py-3 before:border-separate before:bottom-10 before:font-nunito_sans">
                            <p className="absolute box-border caret-transparent text-nowrap right-[5px] bottom-10">
                              <span className="box-border caret-transparent text-nowrap">
                                <img
                                  src="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-2.svg"
                                  alt="Icon"
                                  className="text-yellow-300 text-xs caret-transparent inline-block h-3 leading-[18px] text-nowrap mr-5"
                                />
                              </span>
                              <span className="text-white text-lg font-bold box-border caret-transparent leading-[27px] text-nowrap">
                                9.2
                              </span>
                            </p>
                          </div>
                          <div className="absolute box-border caret-transparent text-nowrap right-1.5 bottom-1.5">
                            <span className="text-white font-bold bg-orange-500 box-border caret-transparent text-nowrap px-1 py-0.5 rounded-bl rounded-br rounded-tl rounded-tr">
                              K
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="relative text-zinc-800 text-base font-bold box-border caret-transparent leading-[25.6px] capitalize text-nowrap w-32 mt-2">
                        <a
                          type="button"
                          href="/dat-ve/wicked-2/"
                          className="text-sm font-semibold box-border caret-transparent flow-root text-ellipsis w-[140px] overflow-hidden"
                        >
                          Wicked: Phần 2
                        </a>
                      </div>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="box-border caret-transparent hover:text-neutral-600 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
                <div className="box-border caret-transparent hover:text-neutral-600 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
                  <span className="box-border caret-transparent border-sky-700 border-l-4 border-solid hover:text-neutral-600 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-sky-800 hover:rounded-none hover:border-l-104 hover:border-r-0 hover:border-y-0 hover:border-solid"></span>
                  <a
                    type="button"
                    href="/phim-sap-chieu/"
                    className="text-zinc-800 box-border caret-transparent uppercase pl-2 hover:text-orange-500"
                  >
                    Phim sắp chiếu
                  </a>
                </div>
                <ul className="box-border caret-transparent gap-x-4 flex justify-between list-none gap-y-4 pl-0 hover:text-neutral-600 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
                  <li className="text-black text-sm box-border caret-transparent leading-[21px] py-2 hover:text-neutral-900 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
                    <div className="relative box-border caret-transparent inline-block max-w-full text-nowrap w-[140px] hover:text-black hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
                      <div className="box-border caret-transparent inline-block max-w-full text-nowrap overflow-hidden rounded-bl rounded-br rounded-tl rounded-tr">
                        <div className="relative box-border caret-transparent max-w-full object-cover text-nowrap rounded-bl rounded-br rounded-tl rounded-tr">
                          <a
                            href="/dat-ve/zootopia-2/"
                            className="box-border caret-transparent text-nowrap"
                          >
                            <img
                              alt="zootopia-2"
                              src="https://c.animaapp.com/mia11x88YzfQBE/assets/zootopia-500_1762159348935.jpg"
                              className="text-transparent aspect-[auto_140_/_200] box-border blur-0 max-w-full object-cover text-nowrap w-[140px]"
                            />
                          </a>
                          <div className="box-border caret-transparent text-nowrap before:accent-auto before:bg-black/40 before:box-border before:caret-transparent before:text-black before:block before:text-sm before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-[21px] before:list-outside before:list-none before:pointer-events-auto before:absolute before:right-[-5px] before:text-left before:indent-[0px] before:normal-case before:text-nowrap before:visible before:px-[44.8px] before:py-3 before:border-separate before:bottom-10 before:font-nunito_sans">
                            <p className="absolute box-border caret-transparent text-nowrap right-[5px] bottom-10">
                              <span className="box-border caret-transparent text-nowrap">
                                <img
                                  src="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-2.svg"
                                  alt="Icon"
                                  className="text-yellow-300 text-xs caret-transparent inline-block h-3 leading-[18px] text-nowrap mr-5"
                                />
                              </span>
                              <span className="text-white text-lg font-bold box-border caret-transparent leading-[27px] text-nowrap">
                                9.4
                              </span>
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="relative text-zinc-800 text-base font-bold box-border caret-transparent leading-[25.6px] capitalize text-nowrap w-32 mt-2">
                        <a
                          type="button"
                          href="/dat-ve/zootopia-2/"
                          className="text-sm font-semibold box-border caret-transparent flow-root text-ellipsis w-[140px] overflow-hidden"
                        >
                          Phi Vụ Động Trời 2
                        </a>
                      </div>
                    </div>
                  </li>
                  <li className="text-black text-sm box-border caret-transparent leading-[21px] py-2 hover:text-neutral-900 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
                    <div className="relative box-border caret-transparent inline-block max-w-full text-nowrap w-[140px] hover:text-black hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
                      <div className="box-border caret-transparent inline-block max-w-full text-nowrap overflow-hidden rounded-bl rounded-br rounded-tl rounded-tr">
                        <div className="relative box-border caret-transparent max-w-full object-cover text-nowrap rounded-bl rounded-br rounded-tl rounded-tr">
                          <a
                            href="/dat-ve/quan-ky-nam/"
                            className="box-border caret-transparent text-nowrap"
                          >
                            <img
                              alt="quan-ky-nam"
                              src="https://c.animaapp.com/mia11x88YzfQBE/assets/quan-ky-nam-500_1763438925425.jpg"
                              className="text-transparent aspect-[auto_140_/_200] box-border blur-0 max-w-full object-cover text-nowrap w-[140px]"
                            />
                          </a>
                          <div className="box-border caret-transparent text-nowrap before:accent-auto before:bg-black/40 before:box-border before:caret-transparent before:text-black before:block before:text-sm before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-[21px] before:list-outside before:list-none before:pointer-events-auto before:absolute before:right-[-5px] before:text-left before:indent-[0px] before:normal-case before:text-nowrap before:visible before:px-[44.8px] before:py-3 before:border-separate before:bottom-10 before:font-nunito_sans">
                            <p className="absolute box-border caret-transparent text-nowrap right-[5px] bottom-10">
                              <span className="box-border caret-transparent text-nowrap">
                                <img
                                  src="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-2.svg"
                                  alt="Icon"
                                  className="text-yellow-300 text-xs caret-transparent inline-block h-3 leading-[18px] text-nowrap mr-5"
                                />
                              </span>
                              <span className="text-white text-lg font-bold box-border caret-transparent leading-[27px] text-nowrap">
                                8.5
                              </span>
                            </p>
                          </div>
                          <div className="absolute box-border caret-transparent text-nowrap right-1.5 bottom-1.5">
                            <span className="text-white font-bold bg-orange-500 box-border caret-transparent text-nowrap px-1 py-0.5 rounded-bl rounded-br rounded-tl rounded-tr">
                              T16
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="relative text-zinc-800 text-base font-bold box-border caret-transparent leading-[25.6px] capitalize text-nowrap w-32 mt-2">
                        <a
                          type="button"
                          href="/dat-ve/quan-ky-nam/"
                          className="text-sm font-semibold box-border caret-transparent flow-root text-ellipsis w-[140px] overflow-hidden"
                        >
                          Quán Kỳ Nam
                        </a>
                      </div>
                    </div>
                  </li>
                  <li className="text-black text-sm box-border caret-transparent leading-[21px] py-2 hover:text-neutral-900 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
                    <div className="relative box-border caret-transparent inline-block max-w-full text-nowrap w-[140px] hover:text-black hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
                      <div className="box-border caret-transparent inline-block max-w-full text-nowrap overflow-hidden rounded-bl rounded-br rounded-tl rounded-tr">
                        <div className="relative box-border caret-transparent max-w-full object-cover text-nowrap rounded-bl rounded-br rounded-tl rounded-tr">
                          <a
                            href="/dat-ve/now-you-see-me-now-you-dont/"
                            className="box-border caret-transparent text-nowrap"
                          >
                            <img
                              alt="now-you-see-me-now-you-dont"
                              src="https://c.animaapp.com/mia11x88YzfQBE/assets/phi-vu-the-ky-500_1763453727457.jpg"
                              className="text-transparent aspect-[auto_140_/_200] box-border blur-0 max-w-full object-cover text-nowrap w-[140px]"
                            />
                          </a>
                          <div className="box-border caret-transparent text-nowrap before:accent-auto before:bg-black/40 before:box-border before:caret-transparent before:text-black before:block before:text-sm before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-[21px] before:list-outside before:list-none before:pointer-events-auto before:absolute before:right-[-5px] before:text-left before:indent-[0px] before:normal-case before:text-nowrap before:visible before:px-[44.8px] before:py-3 before:border-separate before:bottom-10 before:font-nunito_sans">
                            <p className="absolute box-border caret-transparent text-nowrap right-[5px] bottom-10">
                              <span className="box-border caret-transparent text-nowrap">
                                <img
                                  src="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-2.svg"
                                  alt="Icon"
                                  className="text-yellow-300 text-xs caret-transparent inline-block h-3 leading-[18px] text-nowrap mr-5"
                                />
                              </span>
                              <span className="text-white text-lg font-bold box-border caret-transparent leading-[27px] text-nowrap">
                                10
                              </span>
                            </p>
                          </div>
                          <div className="absolute box-border caret-transparent text-nowrap right-1.5 bottom-1.5">
                            <span className="text-white font-bold bg-orange-500 box-border caret-transparent text-nowrap px-1 py-0.5 rounded-bl rounded-br rounded-tl rounded-tr">
                              T13
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="relative text-zinc-800 text-base font-bold box-border caret-transparent leading-[25.6px] capitalize text-nowrap w-32 mt-2">
                        <a
                          type="button"
                          href="/dat-ve/now-you-see-me-now-you-dont/"
                          className="text-sm font-semibold box-border caret-transparent flow-root text-ellipsis w-[140px] overflow-hidden"
                        >
                          Phi Vụ Thế Kỷ: Thoắt Ẩn Thoắt Hiện
                        </a>
                      </div>
                    </div>
                  </li>
                  <li className="text-black text-sm box-border caret-transparent leading-[21px] py-2 hover:text-neutral-900 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
                    <div className="relative box-border caret-transparent inline-block max-w-full text-nowrap w-[140px] hover:text-black hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
                      <div className="box-border caret-transparent inline-block max-w-full text-nowrap overflow-hidden rounded-bl rounded-br rounded-tl rounded-tr">
                        <div className="relative box-border caret-transparent max-w-full object-cover text-nowrap rounded-bl rounded-br rounded-tl rounded-tr">
                          <a
                            href="/dat-ve/100-meters/"
                            className="box-border caret-transparent text-nowrap"
                          >
                            <img
                              alt="100-meters"
                              src="https://c.animaapp.com/mia11x88YzfQBE/assets/100-meters-500_1763613936832.jpg"
                              className="text-transparent aspect-[auto_140_/_200] box-border blur-0 max-w-full object-cover text-nowrap w-[140px]"
                            />
                          </a>
                          <div className="box-border caret-transparent text-nowrap before:accent-auto before:bg-black/40 before:box-border before:caret-transparent before:text-black before:block before:text-sm before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-[21px] before:list-outside before:list-none before:pointer-events-auto before:absolute before:right-[-5px] before:text-left before:indent-[0px] before:normal-case before:text-nowrap before:visible before:px-[44.8px] before:py-3 before:border-separate before:bottom-10 before:font-nunito_sans">
                            <p className="absolute box-border caret-transparent text-nowrap right-[5px] bottom-10">
                              <span className="box-border caret-transparent text-nowrap">
                                <img
                                  src="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-2.svg"
                                  alt="Icon"
                                  className="text-yellow-300 text-xs caret-transparent inline-block h-3 leading-[18px] text-nowrap mr-5"
                                />
                              </span>
                              <span className="text-white text-lg font-bold box-border caret-transparent leading-[27px] text-nowrap">
                                9.1
                              </span>
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="relative text-zinc-800 text-base font-bold box-border caret-transparent leading-[25.6px] capitalize text-nowrap w-32 mt-2">
                        <a
                          type="button"
                          href="/dat-ve/100-meters/"
                          className="text-sm font-semibold box-border caret-transparent flow-root text-ellipsis w-[140px] overflow-hidden"
                        >
                          100 Mét
                        </a>
                      </div>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="box-border caret-transparent hover:text-neutral-600 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
                <div className="box-border caret-transparent hover:text-neutral-600 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
                  <span className="box-border caret-transparent border-sky-700 border-l-4 border-solid hover:text-neutral-600 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-sky-800 hover:rounded-none hover:border-l-104 hover:border-r-0 hover:border-y-0 hover:border-solid"></span>
                  <a
                    type="button"
                    href="/phim-imax/"
                    className="text-zinc-800 box-border caret-transparent uppercase pl-2 hover:text-orange-500"
                  >
                    Phim IMAX
                  </a>
                </div>
                <ul className="box-border caret-transparent gap-x-4 flex justify-between list-none gap-y-4 pl-0 hover:text-neutral-600 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
                  <li className="text-black text-sm box-border caret-transparent leading-[21px] py-2 hover:text-neutral-900 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
                    <div className="relative box-border caret-transparent inline-block max-w-full text-nowrap w-[140px] hover:text-black hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
                      <div className="box-border caret-transparent inline-block max-w-full text-nowrap overflow-hidden rounded-bl rounded-br rounded-tl rounded-tr">
                        <div className="relative box-border caret-transparent max-w-full object-cover text-nowrap rounded-bl rounded-br rounded-tl rounded-tr">
                          <div className="absolute box-border caret-transparent text-nowrap z-[100] right-1 top-1">
                            <img
                              alt="Film Tag"
                              src="https://c.animaapp.com/mia11x88YzfQBE/assets/film-tag.8f085a74.png"
                              className="text-transparent aspect-[auto_34_/_62] box-border max-w-full text-nowrap w-[34px]"
                            />
                          </div>
                          <a
                            href="/dat-ve/predator-badlands/"
                            className="box-border caret-transparent text-nowrap"
                          >
                            <img
                              alt="predator-badlands"
                              src="https://c.animaapp.com/mia11x88YzfQBE/assets/predator-500_1761029949058.jpg"
                              className="text-transparent aspect-[auto_140_/_200] box-border blur-0 max-w-full object-cover text-nowrap w-[140px]"
                            />
                          </a>
                          <div className="box-border caret-transparent text-nowrap before:accent-auto before:bg-black/40 before:box-border before:caret-transparent before:text-black before:block before:text-sm before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-[21px] before:list-outside before:list-none before:pointer-events-auto before:absolute before:right-[-5px] before:text-left before:indent-[0px] before:normal-case before:text-nowrap before:visible before:px-[44.8px] before:py-3 before:border-separate before:bottom-10 before:font-nunito_sans">
                            <p className="absolute box-border caret-transparent text-nowrap right-[5px] bottom-10">
                              <span className="box-border caret-transparent text-nowrap">
                                <img
                                  src="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-2.svg"
                                  alt="Icon"
                                  className="text-yellow-300 text-xs caret-transparent inline-block h-3 leading-[18px] text-nowrap mr-5"
                                />
                              </span>
                              <span className="text-white text-lg font-bold box-border caret-transparent leading-[27px] text-nowrap">
                                9.3
                              </span>
                            </p>
                          </div>
                          <div className="absolute box-border caret-transparent text-nowrap right-1.5 bottom-1.5">
                            <span className="text-white font-bold bg-orange-500 box-border caret-transparent text-nowrap px-1 py-0.5 rounded-bl rounded-br rounded-tl rounded-tr">
                              T16
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="relative text-zinc-800 text-base font-bold box-border caret-transparent leading-[25.6px] capitalize text-nowrap w-32 mt-2">
                        <a
                          type="button"
                          href="/dat-ve/predator-badlands/"
                          className="text-sm font-semibold box-border caret-transparent flow-root text-ellipsis w-[140px] overflow-hidden"
                        >
                          Predator: Badlands
                        </a>
                      </div>
                    </div>
                  </li>
                  <li className="text-black text-sm box-border caret-transparent leading-[21px] py-2 hover:text-neutral-900 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
                    <div className="relative box-border caret-transparent inline-block max-w-full text-nowrap w-[140px] hover:text-black hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
                      <div className="box-border caret-transparent inline-block max-w-full text-nowrap overflow-hidden rounded-bl rounded-br rounded-tl rounded-tr">
                        <div className="relative box-border caret-transparent max-w-full object-cover text-nowrap rounded-bl rounded-br rounded-tl rounded-tr">
                          <div className="absolute box-border caret-transparent text-nowrap z-[100] right-1 top-1">
                            <img
                              alt="Film Tag"
                              src="https://c.animaapp.com/mia11x88YzfQBE/assets/film-tag.8f085a74.png"
                              className="text-transparent aspect-[auto_34_/_62] box-border max-w-full text-nowrap w-[34px]"
                            />
                          </div>
                          <a
                            href="/dat-ve/zootopia-2/"
                            className="box-border caret-transparent text-nowrap"
                          >
                            <img
                              alt="zootopia-2"
                              src="https://c.animaapp.com/mia11x88YzfQBE/assets/zootopia-500_1762159348935.jpg"
                              className="text-transparent aspect-[auto_140_/_200] box-border blur-0 max-w-full object-cover text-nowrap w-[140px]"
                            />
                          </a>
                          <div className="box-border caret-transparent text-nowrap before:accent-auto before:bg-black/40 before:box-border before:caret-transparent before:text-black before:block before:text-sm before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-[21px] before:list-outside before:list-none before:pointer-events-auto before:absolute before:right-[-5px] before:text-left before:indent-[0px] before:normal-case before:text-nowrap before:visible before:px-[44.8px] before:py-3 before:border-separate before:bottom-10 before:font-nunito_sans">
                            <p className="absolute box-border caret-transparent text-nowrap right-[5px] bottom-10">
                              <span className="box-border caret-transparent text-nowrap">
                                <img
                                  src="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-2.svg"
                                  alt="Icon"
                                  className="text-yellow-300 text-xs caret-transparent inline-block h-3 leading-[18px] text-nowrap mr-5"
                                />
                              </span>
                              <span className="text-white text-lg font-bold box-border caret-transparent leading-[27px] text-nowrap">
                                9.4
                              </span>
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="relative text-zinc-800 text-base font-bold box-border caret-transparent leading-[25.6px] capitalize text-nowrap w-32 mt-2">
                        <a
                          type="button"
                          href="/dat-ve/zootopia-2/"
                          className="text-sm font-semibold box-border caret-transparent flow-root text-ellipsis w-[140px] overflow-hidden"
                        >
                          Zootopia 2
                        </a>
                      </div>
                    </div>
                  </li>
                  <li className="text-black text-sm box-border caret-transparent leading-[21px] py-2 hover:text-neutral-900 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
                    <div className="relative box-border caret-transparent inline-block max-w-full text-nowrap w-[140px] hover:text-black hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
                      <div className="box-border caret-transparent inline-block max-w-full text-nowrap overflow-hidden rounded-bl rounded-br rounded-tl rounded-tr">
                        <div className="relative box-border caret-transparent max-w-full object-cover text-nowrap rounded-bl rounded-br rounded-tl rounded-tr">
                          <div className="absolute box-border caret-transparent text-nowrap z-[100] right-1 top-1">
                            <img
                              alt="Film Tag"
                              src="https://c.animaapp.com/mia11x88YzfQBE/assets/film-tag.8f085a74.png"
                              className="text-transparent aspect-[auto_34_/_62] box-border max-w-full text-nowrap w-[34px]"
                            />
                          </div>
                          <a
                            href="/dat-ve/wicked-2/"
                            className="box-border caret-transparent text-nowrap"
                          >
                            <img
                              alt="wicked-2"
                              src="https://c.animaapp.com/mia11x88YzfQBE/assets/wicked-2-500_1762335948066.jpg"
                              className="text-transparent aspect-[auto_140_/_200] box-border blur-0 max-w-full object-cover text-nowrap w-[140px]"
                            />
                          </a>
                          <div className="box-border caret-transparent text-nowrap before:accent-auto before:bg-black/40 before:box-border before:caret-transparent before:text-black before:block before:text-sm before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-[21px] before:list-outside before:list-none before:pointer-events-auto before:absolute before:right-[-5px] before:text-left before:indent-[0px] before:normal-case before:text-nowrap before:visible before:px-[44.8px] before:py-3 before:border-separate before:bottom-10 before:font-nunito_sans">
                            <p className="absolute box-border caret-transparent text-nowrap right-[5px] bottom-10">
                              <span className="box-border caret-transparent text-nowrap">
                                <img
                                  src="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-2.svg"
                                  alt="Icon"
                                  className="text-yellow-300 text-xs caret-transparent inline-block h-3 leading-[18px] text-nowrap mr-5"
                                />
                              </span>
                              <span className="text-white text-lg font-bold box-border caret-transparent leading-[27px] text-nowrap">
                                9.2
                              </span>
                            </p>
                          </div>
                          <div className="absolute box-border caret-transparent text-nowrap right-1.5 bottom-1.5">
                            <span className="text-white font-bold bg-orange-500 box-border caret-transparent text-nowrap px-1 py-0.5 rounded-bl rounded-br rounded-tl rounded-tr">
                              K
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="relative text-zinc-800 text-base font-bold box-border caret-transparent leading-[25.6px] capitalize text-nowrap w-32 mt-2">
                        <a
                          type="button"
                          href="/dat-ve/wicked-2/"
                          className="text-sm font-semibold box-border caret-transparent flow-root text-ellipsis w-[140px] overflow-hidden"
                        >
                          Wicked 2: For Good
                        </a>
                      </div>
                    </div>
                  </li>
                  <li className="text-black text-sm box-border caret-transparent leading-[21px] py-2 hover:text-neutral-900 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
                    <div className="relative box-border caret-transparent inline-block max-w-full text-nowrap w-[140px] hover:text-black hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
                      <div className="box-border caret-transparent inline-block max-w-full text-nowrap overflow-hidden rounded-bl rounded-br rounded-tl rounded-tr">
                        <div className="relative box-border caret-transparent max-w-full object-cover text-nowrap rounded-bl rounded-br rounded-tl rounded-tr">
                          <a
                            href="/dat-ve/the-running-man/"
                            className="box-border caret-transparent text-nowrap"
                          >
                            <img
                              alt="the-running-man"
                              src="https://c.animaapp.com/mia11x88YzfQBE/assets/trm-500_1761536525591.jpg"
                              className="text-transparent aspect-[auto_140_/_200] box-border blur-0 max-w-full object-cover text-nowrap w-[140px]"
                            />
                          </a>
                          <div className="box-border caret-transparent text-nowrap before:accent-auto before:bg-black/40 before:box-border before:caret-transparent before:text-black before:block before:text-sm before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-[21px] before:list-outside before:list-none before:pointer-events-auto before:absolute before:right-[-5px] before:text-left before:indent-[0px] before:normal-case before:text-nowrap before:visible before:px-[44.8px] before:py-3 before:border-separate before:bottom-10 before:font-nunito_sans">
                            <p className="absolute box-border caret-transparent text-nowrap right-[5px] bottom-10">
                              <span className="box-border caret-transparent text-nowrap">
                                <img
                                  src="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-2.svg"
                                  alt="Icon"
                                  className="text-yellow-300 text-xs caret-transparent inline-block h-3 leading-[18px] text-nowrap mr-5"
                                />
                              </span>
                              <span className="text-white text-lg font-bold box-border caret-transparent leading-[27px] text-nowrap">
                                7
                              </span>
                            </p>
                          </div>
                          <div className="absolute box-border caret-transparent text-nowrap right-1.5 bottom-1.5">
                            <span className="text-white font-bold bg-orange-500 box-border caret-transparent text-nowrap px-1 py-0.5 rounded-bl rounded-br rounded-tl rounded-tr">
                              T18
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="relative text-zinc-800 text-base font-bold box-border caret-transparent leading-[25.6px] capitalize text-nowrap w-32 mt-2">
                        <a
                          type="button"
                          href="/dat-ve/the-running-man/"
                          className="text-sm font-semibold box-border caret-transparent flow-root text-ellipsis w-[140px] overflow-hidden"
                        >
                          The Running Man
                        </a>
                      </div>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="relative box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
        <div className="box-border caret-transparent text-left px-3 hover:text-orange-500 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
          <a className="text-sm items-center box-border caret-transparent flex justify-between leading-[21px] capitalize pr-5 py-7 md:pr-0 hover:text-orange-500">
            Star Shop
            <span className="text-neutral-500 text-[10px] box-border caret-transparent block leading-[15px] md:hidden hover:text-neutral-600 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
              <i className="italic box-border caret-transparent hover:text-neutral-500 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid"></i>
            </span>
            <span className="text-neutral-500 text-[10px] box-border caret-transparent hidden leading-[15px] min-h-0 min-w-0 ml-0 md:block md:min-h-[auto] md:min-w-[auto] md:ml-2 hover:text-neutral-600 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
              <img
                src="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-3.svg"
                alt="Icon"
                className="caret-transparent inline-block h-2.5"
              />
            </span>
          </a>
          <div className="box-border caret-transparent hover:text-neutral-600 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
            <div className="absolute box-border caret-transparent hidden left-[-45px] z-[800] top-[65px] hover:text-neutral-600 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
              <div className="bg-white shadow-[rgba(0,0,0,0.08)_0px_6px_16px_0px,rgba(0,0,0,0.12)_0px_3px_6px_-4px,rgba(0,0,0,0.05)_0px_9px_28px_8px] box-border caret-transparent min-w-[200px] text-center border rounded-bl rounded-br rounded-tl rounded-tr border-solid border-white hover:text-neutral-600 hover:bg-neutral-100 hover:shadow-[rgba(0,0,0,0.08)_0px_6px_16px_0px,rgba(0,0,0,0.12)_0px_3px_6px_-4px,rgba(0,0,0,0.05)_0px_9px_28px_8px] hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border hover:rounded-bl hover:rounded-br hover:rounded-tl hover:rounded-tr hover:border-solid hover:border-neutral-100">
                <ul className="box-border caret-transparent list-none pl-0 hover:text-neutral-600 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
                  <li className="text-black text-sm box-border caret-transparent leading-[21px] capitalize hover:text-orange-500 hover:bg-orange-500/10 hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-orange-500 hover:rounded-none hover:border-l-4 hover:border-r-0 hover:border-y-0 hover:border-solid">
                    <a
                      href="/product-category/galaxy-merch/"
                      className="box-border caret-transparent block py-2"
                    >
                      Seasonal Merchandise
                    </a>
                  </li>
                  <li className="text-black text-sm box-border caret-transparent leading-[21px] capitalize hover:text-orange-500 hover:bg-orange-500/10 hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-orange-500 hover:rounded-none hover:border-l-4 hover:border-r-0 hover:border-y-0 hover:border-solid">
                    <a
                      href="/product-category/movie-merch/"
                      className="box-border caret-transparent block py-2"
                    >
                      Movie Merchandise
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="relative box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
        <div className="box-border caret-transparent text-left px-3 hover:text-orange-500 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
          <a className="text-sm items-center box-border caret-transparent flex justify-between leading-[21px] capitalize pr-5 py-7 md:pr-0 hover:text-orange-500">
            Góc điện ảnh
            <span className="text-neutral-500 text-[10px] box-border caret-transparent block leading-[15px] md:hidden hover:text-neutral-600 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
              <i className="italic box-border caret-transparent hover:text-neutral-500 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid"></i>
            </span>
            <span className="text-neutral-500 text-[10px] box-border caret-transparent hidden leading-[15px] min-h-0 min-w-0 ml-0 md:block md:min-h-[auto] md:min-w-[auto] md:ml-2 hover:text-neutral-600 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
              <img
                src="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-3.svg"
                alt="Icon"
                className="caret-transparent inline-block h-2.5"
              />
            </span>
          </a>
          <div className="box-border caret-transparent hover:text-neutral-600 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
            <div className="absolute box-border caret-transparent hidden left-[-45px] z-[800] top-[65px] hover:text-neutral-600 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
              <div className="bg-white shadow-[rgba(0,0,0,0.08)_0px_6px_16px_0px,rgba(0,0,0,0.12)_0px_3px_6px_-4px,rgba(0,0,0,0.05)_0px_9px_28px_8px] box-border caret-transparent min-w-[200px] text-center border rounded-bl rounded-br rounded-tl rounded-tr border-solid border-white hover:text-neutral-600 hover:bg-neutral-100 hover:shadow-[rgba(0,0,0,0.08)_0px_6px_16px_0px,rgba(0,0,0,0.12)_0px_3px_6px_-4px,rgba(0,0,0,0.05)_0px_9px_28px_8px] hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border hover:rounded-bl hover:rounded-br hover:rounded-tl hover:rounded-tr hover:border-solid hover:border-neutral-100">
                <ul className="box-border caret-transparent list-none pl-0 hover:text-neutral-600 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
                  <li className="text-black text-sm box-border caret-transparent leading-[21px] capitalize hover:text-orange-500 hover:bg-orange-500/10 hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-orange-500 hover:rounded-none hover:border-l-4 hover:border-r-0 hover:border-y-0 hover:border-solid">
                    <a
                      href="/dien-anh/"
                      className="box-border caret-transparent block py-2"
                    >
                      Thể loại phim
                    </a>
                  </li>
                  <li className="text-black text-sm box-border caret-transparent leading-[21px] capitalize hover:text-orange-500 hover:bg-orange-500/10 hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-orange-500 hover:rounded-none hover:border-l-4 hover:border-r-0 hover:border-y-0 hover:border-solid">
                    <a
                      href="/dien-vien/"
                      className="box-border caret-transparent block py-2"
                    >
                      Diễn Viên
                    </a>
                  </li>
                  <li className="text-black text-sm box-border caret-transparent leading-[21px] capitalize hover:text-orange-500 hover:bg-orange-500/10 hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-orange-500 hover:rounded-none hover:border-l-4 hover:border-r-0 hover:border-y-0 hover:border-solid">
                    <a
                      href="/dao-dien/"
                      className="box-border caret-transparent block py-2"
                    >
                      Đạo Diễn
                    </a>
                  </li>
                  <li className="text-black text-sm box-border caret-transparent leading-[21px] capitalize hover:text-orange-500 hover:bg-orange-500/10 hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-orange-500 hover:rounded-none hover:border-l-4 hover:border-r-0 hover:border-y-0 hover:border-solid">
                    <a
                      href="/binh-luan-phim/"
                      className="box-border caret-transparent block py-2"
                    >
                      Bình Luận Phim
                    </a>
                  </li>
                  <li className="text-black text-sm box-border caret-transparent leading-[21px] capitalize hover:text-orange-500 hover:bg-orange-500/10 hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-orange-500 hover:rounded-none hover:border-l-4 hover:border-r-0 hover:border-y-0 hover:border-solid">
                    <a
                      href="/movie-blog/"
                      className="box-border caret-transparent block py-2"
                    >
                      Blog Điện Ảnh
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="relative box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
        <div className="box-border caret-transparent text-left px-3 hover:text-orange-500 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
          <a className="text-sm items-center box-border caret-transparent flex justify-between leading-[21px] capitalize pr-5 py-7 md:pr-0 hover:text-orange-500">
            Sự Kiện
            <span className="text-neutral-500 text-[10px] box-border caret-transparent block leading-[15px] md:hidden hover:text-neutral-600 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
              <i className="italic box-border caret-transparent hover:text-neutral-500 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid"></i>
            </span>
            <span className="text-neutral-500 text-[10px] box-border caret-transparent hidden leading-[15px] min-h-0 min-w-0 ml-0 md:block md:min-h-[auto] md:min-w-[auto] md:ml-2 hover:text-neutral-600 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
              <img
                src="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-3.svg"
                alt="Icon"
                className="caret-transparent inline-block h-2.5"
              />
            </span>
          </a>
          <div className="box-border caret-transparent hover:text-neutral-600 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
            <div className="absolute box-border caret-transparent hidden left-[-45px] z-[800] top-[65px] hover:text-neutral-600 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
              <div className="bg-white shadow-[rgba(0,0,0,0.08)_0px_6px_16px_0px,rgba(0,0,0,0.12)_0px_3px_6px_-4px,rgba(0,0,0,0.05)_0px_9px_28px_8px] box-border caret-transparent min-w-[200px] text-center border rounded-bl rounded-br rounded-tl rounded-tr border-solid border-white hover:text-neutral-600 hover:bg-neutral-100 hover:shadow-[rgba(0,0,0,0.08)_0px_6px_16px_0px,rgba(0,0,0,0.12)_0px_3px_6px_-4px,rgba(0,0,0,0.05)_0px_9px_28px_8px] hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border hover:rounded-bl hover:rounded-br hover:rounded-tl hover:rounded-tr hover:border-solid hover:border-neutral-100">
                <ul className="box-border caret-transparent list-none pl-0 hover:text-neutral-600 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
                  <li className="text-black text-sm box-border caret-transparent leading-[21px] capitalize hover:text-orange-500 hover:bg-orange-500/10 hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-orange-500 hover:rounded-none hover:border-l-4 hover:border-r-0 hover:border-y-0 hover:border-solid">
                    <a
                      href="/khuyen-mai/"
                      className="box-border caret-transparent block py-2"
                    >
                      Ưu đãi
                    </a>
                  </li>
                  <li className="text-black text-sm box-border caret-transparent leading-[21px] capitalize hover:text-orange-500 hover:bg-orange-500/10 hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-orange-500 hover:rounded-none hover:border-l-4 hover:border-r-0 hover:border-y-0 hover:border-solid">
                    <a
                      href="/phim-hay/"
                      className="box-border caret-transparent block py-2"
                    >
                      Phim Hay Tháng
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="relative box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
        <div className="box-border caret-transparent text-left px-3 hover:text-orange-500 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
          <a className="text-sm items-center box-border caret-transparent flex justify-between leading-[21px] capitalize pr-5 py-7 md:pr-0 hover:text-orange-500">
            Rạp/Giá vé
            <span className="text-neutral-500 text-[10px] box-border caret-transparent block leading-[15px] md:hidden hover:text-neutral-600 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
              <i className="italic box-border caret-transparent hover:text-neutral-500 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid"></i>
            </span>
            <span className="text-neutral-500 text-[10px] box-border caret-transparent hidden leading-[15px] min-h-0 min-w-0 ml-0 md:block md:min-h-[auto] md:min-w-[auto] md:ml-2 hover:text-neutral-600 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
              <img
                src="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-3.svg"
                alt="Icon"
                className="caret-transparent inline-block h-2.5"
              />
            </span>
          </a>
          <div className="absolute box-border caret-transparent hidden left-[-45px] z-[800] top-[65px] hover:text-neutral-600 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
            <div className="bg-white shadow-[rgba(0,0,0,0.08)_0px_6px_16px_0px,rgba(0,0,0,0.12)_0px_3px_6px_-4px,rgba(0,0,0,0.05)_0px_9px_28px_8px] box-border caret-transparent min-w-[250px] text-center border rounded-bl rounded-br rounded-tl rounded-tr border-solid border-white hover:text-neutral-600 hover:bg-neutral-100 hover:shadow-[rgba(0,0,0,0.08)_0px_6px_16px_0px,rgba(0,0,0,0.12)_0px_3px_6px_-4px,rgba(0,0,0,0.05)_0px_9px_28px_8px] hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border hover:rounded-bl hover:rounded-br hover:rounded-tl hover:rounded-tr hover:border-solid hover:border-neutral-100">
              <ul className="box-border caret-transparent list-none max-h-80 scroll-smooth overflow-auto pl-0 hover:text-neutral-600 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
                <li className="text-black text-sm box-border caret-transparent leading-[21px] hover:text-orange-500 hover:bg-orange-500/10 hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-orange-500 hover:rounded-none hover:border-l-4 hover:border-r-0 hover:border-y-0 hover:border-solid">
                  <a
                    href="/rap-gia-ve/galaxy-nguyen-du/"
                    className="box-border caret-transparent block py-2"
                  >
                    Galaxy Nguyễn Du
                  </a>
                </li>
                <li className="text-black text-sm box-border caret-transparent leading-[21px] hover:text-orange-500 hover:bg-orange-500/10 hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-orange-500 hover:rounded-none hover:border-l-4 hover:border-r-0 hover:border-y-0 hover:border-solid">
                  <a
                    href="/rap-gia-ve/galaxy-sala/"
                    className="box-border caret-transparent block py-2"
                  >
                    Galaxy Sala
                  </a>
                </li>
                <li className="text-black text-sm box-border caret-transparent leading-[21px] hover:text-orange-500 hover:bg-orange-500/10 hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-orange-500 hover:rounded-none hover:border-l-4 hover:border-r-0 hover:border-y-0 hover:border-solid">
                  <a
                    href="/rap-gia-ve/galaxy-tan-binh/"
                    className="box-border caret-transparent block py-2"
                  >
                    Galaxy Tân Bình
                  </a>
                </li>
                <li className="text-black text-sm box-border caret-transparent leading-[21px] hover:text-orange-500 hover:bg-orange-500/10 hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-orange-500 hover:rounded-none hover:border-l-4 hover:border-r-0 hover:border-y-0 hover:border-solid">
                  <a
                    href="/rap-gia-ve/galaxy-kinh-duong-vuong/"
                    className="box-border caret-transparent block py-2"
                  >
                    Galaxy Kinh Dương Vương
                  </a>
                </li>
                <li className="text-black text-sm box-border caret-transparent leading-[21px] hover:text-orange-500 hover:bg-orange-500/10 hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-orange-500 hover:rounded-none hover:border-l-4 hover:border-r-0 hover:border-y-0 hover:border-solid">
                  <a
                    href="/rap-gia-ve/galaxy-quang-trung/"
                    className="box-border caret-transparent block py-2"
                  >
                    Galaxy Quang Trung
                  </a>
                </li>
                <li className="text-black text-sm box-border caret-transparent leading-[21px] hover:text-orange-500 hover:bg-orange-500/10 hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-orange-500 hover:rounded-none hover:border-l-4 hover:border-r-0 hover:border-y-0 hover:border-solid">
                  <a
                    href="/rap-gia-ve/galaxy-ben-tre/"
                    className="box-border caret-transparent block py-2"
                  >
                    Galaxy Bến Tre
                  </a>
                </li>
                <li className="text-black text-sm box-border caret-transparent leading-[21px] hover:text-orange-500 hover:bg-orange-500/10 hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-orange-500 hover:rounded-none hover:border-l-4 hover:border-r-0 hover:border-y-0 hover:border-solid">
                  <a
                    href="/rap-gia-ve/galaxy-mipec-long-bien/"
                    className="box-border caret-transparent block py-2"
                  >
                    Galaxy Mipec Long Biên
                  </a>
                </li>
                <li className="text-black text-sm box-border caret-transparent leading-[21px] hover:text-orange-500 hover:bg-orange-500/10 hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-orange-500 hover:rounded-none hover:border-l-4 hover:border-r-0 hover:border-y-0 hover:border-solid">
                  <a
                    href="/rap-gia-ve/galaxy-da-nang/"
                    className="box-border caret-transparent block py-2"
                  >
                    Galaxy Đà Nẵng
                  </a>
                </li>
                <li className="text-black text-sm box-border caret-transparent leading-[21px] hover:text-orange-500 hover:bg-orange-500/10 hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-orange-500 hover:rounded-none hover:border-l-4 hover:border-r-0 hover:border-y-0 hover:border-solid">
                  <a
                    href="/rap-gia-ve/galaxy-ca-mau/"
                    className="box-border caret-transparent block py-2"
                  >
                    Galaxy Cà Mau
                  </a>
                </li>
                <li className="text-black text-sm box-border caret-transparent leading-[21px] hover:text-orange-500 hover:bg-orange-500/10 hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-orange-500 hover:rounded-none hover:border-l-4 hover:border-r-0 hover:border-y-0 hover:border-solid">
                  <a
                    href="/rap-gia-ve/galaxy-trung-chanh/"
                    className="box-border caret-transparent block py-2"
                  >
                    Galaxy Trung Chánh
                  </a>
                </li>
                <li className="text-black text-sm box-border caret-transparent leading-[21px] hover:text-orange-500 hover:bg-orange-500/10 hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-orange-500 hover:rounded-none hover:border-l-4 hover:border-r-0 hover:border-y-0 hover:border-solid">
                  <a
                    href="/rap-gia-ve/galaxy-huynh-tan-phat/"
                    className="box-border caret-transparent block py-2"
                  >
                    Galaxy Huỳnh Tấn Phát
                  </a>
                </li>
                <li className="text-black text-sm box-border caret-transparent leading-[21px] hover:text-orange-500 hover:bg-orange-500/10 hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-orange-500 hover:rounded-none hover:border-l-4 hover:border-r-0 hover:border-y-0 hover:border-solid">
                  <a
                    href="/rap-gia-ve/galaxy-vinh/"
                    className="box-border caret-transparent block py-2"
                  >
                    Galaxy Vinh
                  </a>
                </li>
                <li className="text-black text-sm box-border caret-transparent leading-[21px] hover:text-orange-500 hover:bg-orange-500/10 hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-orange-500 hover:rounded-none hover:border-l-4 hover:border-r-0 hover:border-y-0 hover:border-solid">
                  <a
                    href="/rap-gia-ve/galaxy-hai-phong/"
                    className="box-border caret-transparent block py-2"
                  >
                    Galaxy Hải Phòng
                  </a>
                </li>
                <li className="text-black text-sm box-border caret-transparent leading-[21px] hover:text-orange-500 hover:bg-orange-500/10 hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-orange-500 hover:rounded-none hover:border-l-4 hover:border-r-0 hover:border-y-0 hover:border-solid">
                  <a
                    href="/rap-gia-ve/galaxy-nguyen-van-qua/"
                    className="box-border caret-transparent block py-2"
                  >
                    Galaxy Nguyễn Văn Quá
                  </a>
                </li>
                <li className="text-black text-sm box-border caret-transparent leading-[21px] hover:text-orange-500 hover:bg-orange-500/10 hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-orange-500 hover:rounded-none hover:border-l-4 hover:border-r-0 hover:border-y-0 hover:border-solid">
                  <a
                    href="/rap-gia-ve/galaxy-buon-ma-thuot/"
                    className="box-border caret-transparent block py-2"
                  >
                    Galaxy Buôn Ma Thuột
                  </a>
                </li>
                <li className="text-black text-sm box-border caret-transparent leading-[21px] hover:text-orange-500 hover:bg-orange-500/10 hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-orange-500 hover:rounded-none hover:border-l-4 hover:border-r-0 hover:border-y-0 hover:border-solid">
                  <a
                    href="/rap-gia-ve/galaxy-long-xuyen/"
                    className="box-border caret-transparent block py-2"
                  >
                    Galaxy Long Xuyên
                  </a>
                </li>
                <li className="text-black text-sm box-border caret-transparent leading-[21px] hover:text-orange-500 hover:bg-orange-500/10 hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-orange-500 hover:rounded-none hover:border-l-4 hover:border-r-0 hover:border-y-0 hover:border-solid">
                  <a
                    href="/rap-gia-ve/galaxy-linh-trung/"
                    className="box-border caret-transparent block py-2"
                  >
                    Galaxy Co.opXtra Linh Trung
                  </a>
                </li>
                <li className="text-black text-sm box-border caret-transparent leading-[21px] hover:text-orange-500 hover:bg-orange-500/10 hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-orange-500 hover:rounded-none hover:border-l-4 hover:border-r-0 hover:border-y-0 hover:border-solid">
                  <a
                    href="/rap-gia-ve/galaxy-nha-trang-center/"
                    className="box-border caret-transparent block py-2"
                  >
                    Galaxy Nha Trang Center
                  </a>
                </li>
                <li className="text-black text-sm box-border caret-transparent leading-[21px] hover:text-orange-500 hover:bg-orange-500/10 hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-orange-500 hover:rounded-none hover:border-l-4 hover:border-r-0 hover:border-y-0 hover:border-solid">
                  <a
                    href="/rap-gia-ve/galaxy-truong-chinh/"
                    className="box-border caret-transparent block py-2"
                  >
                    Galaxy Trường Chinh
                  </a>
                </li>
                <li className="text-black text-sm box-border caret-transparent leading-[21px] hover:text-orange-500 hover:bg-orange-500/10 hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-orange-500 hover:rounded-none hover:border-l-4 hover:border-r-0 hover:border-y-0 hover:border-solid">
                  <a
                    href="/rap-gia-ve/galaxy-go-mall-ba-ria/"
                    className="box-border caret-transparent block py-2"
                  >
                    Galaxy GO! Mall Bà Rịa
                  </a>
                </li>
                <li className="text-black text-sm box-border caret-transparent leading-[21px] hover:text-orange-500 hover:bg-orange-500/10 hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-orange-500 hover:rounded-none hover:border-l-4 hover:border-r-0 hover:border-y-0 hover:border-solid">
                  <a
                    href="/rap-gia-ve/galaxy-aeon-tan-an/"
                    className="box-border caret-transparent block py-2"
                  >
                    Galaxy Aeon Tân An
                  </a>
                </li>
                <li className="text-black text-sm box-border caret-transparent leading-[21px] hover:text-orange-500 hover:bg-orange-500/10 hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-orange-500 hover:rounded-none hover:border-l-4 hover:border-r-0 hover:border-y-0 hover:border-solid">
                  <a
                    href="/rap-gia-ve/galaxy-cine-gold-coast-nha-trang/"
                    className="box-border caret-transparent block py-2"
                  >
                    Galaxy Cine+ Gold Coast Nha Trang
                  </a>
                </li>
                <li className="text-black text-sm box-border caret-transparent leading-[21px] hover:text-orange-500 hover:bg-orange-500/10 hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-orange-500 hover:rounded-none hover:border-l-4 hover:border-r-0 hover:border-y-0 hover:border-solid">
                  <a
                    href="/rap-gia-ve/galaxy-cine-thiso-phan-huy-ich/"
                    className="box-border caret-transparent block py-2"
                  >
                    Galaxy Cine+ Thiso Phan Huy Ích
                  </a>
                </li>
                <li className="text-black text-sm box-border caret-transparent leading-[21px] hover:text-orange-500 hover:bg-orange-500/10 hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-orange-500 hover:rounded-none hover:border-l-4 hover:border-r-0 hover:border-y-0 hover:border-solid">
                  <a
                    href="/rap-gia-ve/galaxy-aeon-hue/"
                    className="box-border caret-transparent block py-2"
                  >
                    Galaxy Aeon Mall Huế
                  </a>
                </li>
                <li className="text-black text-sm box-border caret-transparent leading-[21px] hover:text-orange-500 hover:bg-orange-500/10 hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-orange-500 hover:rounded-none hover:border-l-4 hover:border-r-0 hover:border-y-0 hover:border-solid">
                  <a
                    href="/rap-gia-ve/galaxy-parc-mall-q8/"
                    className="box-border caret-transparent block py-2"
                  >
                    Galaxy Parc Mall Q8
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
