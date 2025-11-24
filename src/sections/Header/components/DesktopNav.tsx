import { DesktopMenu } from "./DesktopMenu";
import { MobileNavLogo } from "./MobileNavLogo";
import { NavLogo } from "./NavLogo";
import { UserActions } from "./UserActions";


export const DesktopNav = () => {
  return (
    <div className="box-border caret-transparent max-w-none mx-auto px-4 md:max-w-[1200px] md:px-0">
      <nav className="items-center box-border caret-transparent flex justify-start justify-items-center">
        <NavLogo />
        <MobileNavLogo />
        <DesktopMenu />
        <UserActions />
        <div className="items-center box-border caret-transparent flex basis-auto grow-0 justify-end min-h-[auto] min-w-[auto] md:hidden md:basis-6/12 md:grow md:min-h-0 md:min-w-0">
          <a className="text-neutral-500 text-sm box-border caret-transparent block leading-[21px] min-h-[auto] min-w-[auto] capitalize md:inline md:min-h-0 md:min-w-0 hover:text-orange-500">
            <span className="box-border caret-transparent">
              <img
                src="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-5.svg"
                alt="Icon"
                className="box-border caret-transparent h-3.5 w-3.5 mr-1"
              />
            </span>
            Đăng nhập
          </a>
          <button
            aria-label="Toggle navigation"
            className="bg-transparent caret-transparent block min-h-[auto] min-w-[auto] text-center ml-4 p-0 md:inline-block md:min-h-0 md:min-w-0"
          >
            <span className="box-border caret-transparent">
              <img
                src="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-6.svg"
                alt="Icon"
                className="box-border caret-transparent h-3.5 w-5"
              />
            </span>
          </button>
        </div>
      </nav>
    </div>
  );
};
