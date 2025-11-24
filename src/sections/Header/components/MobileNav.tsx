import { MobileMenuList } from "./MobileMenuList";

export const MobileNav = () => {
  return (
    <nav className="fixed bg-white box-border caret-transparent block h-full right-[-500px] translate-x-[100px] w-[287px] z-[1030] overflow-hidden pl-8 pr-4 pt-6 inset-y-0 md:hidden md:transform-none md:w-[346px] md:px-11">
      <div className="box-border caret-transparent flex justify-end">
        <button className="bg-transparent caret-transparent block min-h-[auto] min-w-[auto] text-center p-0 md:min-h-0 md:min-w-0">
          <span className="box-border caret-transparent">
            <img
              src="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-7.svg"
              alt="Icon"
              className="box-border caret-transparent h-3.5 w-3.5"
            />
          </span>
        </button>
      </div>
      <div className="box-border caret-transparent mt-4">
        <div className="relative box-border caret-transparent">
          <img
            src="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-8.svg"
            alt="Icon"
            className="absolute text-zinc-800 caret-transparent h-4 left-[5%] top-[30%]"
          />
          <input
            type="text"
            placeholder="Tìm kiếm"
            value=""
            className="box-border caret-transparent h-10 outline-transparent outline-offset-2 outline outline-2 w-full border border-stone-300 px-10 py-2 rounded-bl rounded-br rounded-tl rounded-tr border-solid"
          />
        </div>
      </div>
      <div className="box-border caret-transparent gap-x-2 flex justify-center gap-y-2 mt-4">
        <a className="box-border caret-transparent block min-h-[auto] min-w-[auto] text-center w-full md:hidden md:min-h-0 md:min-w-0">
          <img
            alt="Ticket"
            src="https://c.animaapp.com/mia11x88YzfQBE/assets/btn-ticket.01407df7.png"
            className="text-transparent aspect-[auto_87_/_27] box-border inline-block blur-0 h-[27px] max-w-min object-cover w-[87px]"
          />
        </a>
        <div className="items-center box-border caret-transparent flex justify-center min-h-[auto] min-w-[auto] w-full md:min-h-0 md:min-w-0">
          <div className="items-center box-border caret-transparent flex grow flex-wrap justify-center min-h-[auto] min-w-[auto] mr-1 md:min-h-0 md:min-w-0">
            <a className="box-border caret-transparent block min-h-[auto] min-w-[auto] md:min-h-0 md:min-w-0">
              <img
                alt="Galaxy - Cinema"
                src="https://c.animaapp.com/mia11x88YzfQBE/assets/join-member-Gstar.svg"
                className="text-transparent aspect-[auto_79_/_42] box-border max-w-full w-[79px]"
              />
            </a>
          </div>
        </div>
        <div className="items-center box-border caret-transparent hidden grow flex-wrap justify-end mr-1"></div>
      </div>
      <div className="box-border caret-transparent flex flex-col mt-4">
        <MobileMenuList />
      </div>
    </nav>
  );
};
