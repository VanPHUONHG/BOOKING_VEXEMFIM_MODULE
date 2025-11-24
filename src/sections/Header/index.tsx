import { DesktopNav } from "./components/DesktopNav";
import { MobileNav } from "./components/MobileNav";


export const Header = () => {
  return (
    <header className="bg-white box-border caret-transparent min-h-20 w-full pt-5 pb-2 md:pt-3">
      <div className="fixed bg-neutral-700 box-border caret-transparent hidden h-[1000px] opacity-60 w-screen z-[1020] overflow-hidden inset-0"></div>
      <DesktopNav />
      <MobileNav />
    </header>
  );
};
