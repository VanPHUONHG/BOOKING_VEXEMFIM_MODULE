import { useNavigate } from "react-router-dom";

export const MovieGrid = () => {
  const navigate = useNavigate();

  return (
    <div className="box-border caret-transparent gap-x-6 grid grid-cols-[repeat(2,minmax(0px,1fr))] gap-y-6 mb-10 md:grid-cols-[repeat(4,minmax(0px,1fr))]">
      <div className="relative box-border caret-transparent w-full group">
        <div className="box-border caret-transparent">
          <div className="relative bg-white box-border caret-transparent basis-[300px] overflow-hidden rounded-[10px] border-2 border-solid border-white">
            <img
              alt="cuoi-vo-cho-cha"
              src="https://c.animaapp.com/mia11x88YzfQBE/assets/cuoi-vo-cho-cha-500_1761896461576.jpg"
              className="text-transparent aspect-[auto_300_/_500] box-border blur-0 max-w-full object-cover w-[300px] transition-transform duration-300 group-hover:scale-105"
            />
            
            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-4 z-10">
              <button
                onClick={() => navigate('/dat-ve/cuoi-vo-cho-cha')}
                className="bg-orange-500 text-white px-8 py-3 rounded-lg font-bold flex items-center gap-2 hover:bg-orange-600 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
                </svg>
                Mua vé
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  console.log("Play trailer");
                }}
                className="bg-transparent text-white px-8 py-3 rounded-lg font-bold flex items-center gap-2 border-2 border-white hover:bg-white hover:text-black transition-colors"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
                Trailer
              </button>
            </div>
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
            <div className="absolute box-border caret-transparent right-1.5 bottom-1.5">
              <span className="text-white text-sm font-bold items-center bg-orange-500 box-border caret-transparent inline-flex h-7 justify-center leading-[21px] text-center w-[38px] rounded-bl rounded-br rounded-tl rounded-tr">
                T13
              </span>
            </div>
          </div>
        </div>
        <div className="relative text-zinc-800 font-bold box-border caret-transparent leading-[25.6px] text-left capitalize mt-2.5">
          <h3 className="box-border caret-transparent flow-root text-ellipsis overflow-hidden">
            Cưới Vợ Cho Cha
          </h3>
        </div>
      </div>
      <div className="relative box-border caret-transparent w-full group">
        <div className="box-border caret-transparent">
          <div className="relative bg-white box-border caret-transparent basis-[300px] overflow-hidden rounded-[10px] border-2 border-solid border-white">
            <img
              alt="truy-tim-long-dien-huong"
              src="https://c.animaapp.com/mia11x88YzfQBE/assets/long-dien-huong-500_1763018944757.jpg"
              className="text-transparent aspect-[auto_300_/_500] box-border blur-0 max-w-full object-cover w-[300px] transition-transform duration-300 group-hover:scale-105"
            />
            
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-4 z-10">
              <button
                onClick={() => navigate('/dat-ve/truy-tim-long-dien-huong')}
                className="bg-orange-500 text-white px-8 py-3 rounded-lg font-bold flex items-center gap-2 hover:bg-orange-600 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
                </svg>
                Mua vé
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  console.log("Play trailer");
                }}
                className="bg-transparent text-white px-8 py-3 rounded-lg font-bold flex items-center gap-2 border-2 border-white hover:bg-white hover:text-black transition-colors"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
                Trailer
              </button>
            </div>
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
                  9.8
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
            Truy Tìm Long Diên Hương
          </h3>
        </div>
      </div>
      <div className="relative box-border caret-transparent w-full group">
        <div className="box-border caret-transparent">
          <div className="relative bg-white box-border caret-transparent basis-[300px] overflow-hidden rounded-[10px] border-2 border-solid border-white">
            <img
              alt="the-first-ride"
              src="https://c.animaapp.com/mia11x88YzfQBE/assets/anh-trai-say-xe-500_1762403106670.jpg"
              className="text-transparent aspect-[auto_300_/_500] box-border blur-0 max-w-full object-cover w-[300px] transition-transform duration-300 group-hover:scale-105"
            />
            
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-4 z-10">
              <button
                onClick={() => navigate('/dat-ve/the-first-ride')}
                className="bg-orange-500 text-white px-8 py-3 rounded-lg font-bold flex items-center gap-2 hover:bg-orange-600 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
                </svg>
                Mua vé
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  console.log("Play trailer");
                }}
                className="bg-transparent text-white px-8 py-3 rounded-lg font-bold flex items-center gap-2 border-2 border-white hover:bg-white hover:text-black transition-colors"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
                Trailer
              </button>
            </div>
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
                  8.9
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
            Anh Trai Say Xe
          </h3>
        </div>
      </div>
      <div className="relative box-border caret-transparent w-full group">
        <div className="box-border caret-transparent">
          <div className="relative bg-white box-border caret-transparent basis-[300px] overflow-hidden rounded-[10px] border-2 border-solid border-white">
            <img
              alt="wicked-2"
              src="https://c.animaapp.com/mia11x88YzfQBE/assets/wicked-2-500_1762335948066.jpg"
              className="text-transparent aspect-[auto_300_/_500] box-border blur-0 max-w-full object-cover w-[300px] transition-transform duration-300 group-hover:scale-105"
            />
            
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-4 z-10">
              <button
                onClick={() => navigate('/dat-ve/wicked-2')}
                className="bg-orange-500 text-white px-8 py-3 rounded-lg font-bold flex items-center gap-2 hover:bg-orange-600 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
                </svg>
                Mua vé
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  console.log("Play trailer");
                }}
                className="bg-transparent text-white px-8 py-3 rounded-lg font-bold flex items-center gap-2 border-2 border-white hover:bg-white hover:text-black transition-colors"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
                Trailer
              </button>
            </div>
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
            Wicked: Phần 2
          </h3>
        </div>
      </div>
      <div className="relative box-border caret-transparent w-full group">
        <div className="box-border caret-transparent">
          <div className="relative bg-white box-border caret-transparent basis-[300px] overflow-hidden rounded-[10px] border-2 border-solid border-white">
            <img
              alt="onoda-10000-nights-in-the-jungle"
              src="https://c.animaapp.com/mia11x88YzfQBE/assets/onoda-10000-nights-in-the-jungle-1_1748329491197.jpg"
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
            Onoda - 10.000 Đêm Trong Rừng
          </h3>
        </div>
      </div>
      <div className="relative box-border caret-transparent w-full group">
        <div className="box-border caret-transparent">
          <div className="relative bg-white box-border caret-transparent basis-[300px] overflow-hidden rounded-[10px] border-2 border-solid border-white">
            <img
              alt="tafiti-across-the-desert"
              src="https://c.animaapp.com/mia11x88YzfQBE/assets/tafiti-500_1762933888548.jpg"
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
            Tafiti Náo Loạn Sa Mạc
          </h3>
        </div>
      </div>
      <div className="relative box-border caret-transparent w-full group">
        <div className="box-border caret-transparent">
          <div className="relative bg-white box-border caret-transparent basis-[300px] overflow-hidden rounded-[10px] border-2 border-solid border-white">
            <img
              alt="keeper"
              src="https://c.animaapp.com/mia11x88YzfQBE/assets/ky-an-nghi-500_1763439052249.jpg"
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
            Kỳ An Nghỉ
          </h3>
        </div>
      </div>
      <div className="relative box-border caret-transparent w-full group">
        <div className="box-border caret-transparent">
          <div className="relative bg-white box-border caret-transparent basis-[300px] overflow-hidden rounded-[10px] border-2 border-solid border-white">
            <img
              alt="haunted-mountains-the-yellow-taboo"
              src="https://c.animaapp.com/mia11x88YzfQBE/assets/nui-te-vong-500_1762157238545.jpg"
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
                  7.1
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
            Núi Tế Vong
          </h3>
        </div>
      </div>
    </div>
  );
};
