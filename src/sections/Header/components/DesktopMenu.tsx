import { DesktopMenuLogo } from "./DesktopMenuLogo";

export const DesktopMenu = () => {
  return (
    <div className="items-center box-border caret-transparent gap-x-8 hidden basis-auto grow-0 min-h-0 min-w-0 gap-y-8 px-5 md:flex md:basis-full md:grow md:min-h-[auto] md:min-w-[auto]">
      <DesktopMenuLogo />
    </div>
  );
};
