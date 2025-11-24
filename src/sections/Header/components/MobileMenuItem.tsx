export type MobileMenuItemProps = {
  title: string;
  iconSrc: string;
  iconAlt: string;
  menuItems: Array<{
    text: string;
    href?: string;
  }>;
  sectionVariant: string;
  containerVariant: string;
};

export const MobileMenuItem = (props: MobileMenuItemProps) => {
  return (
    <div
      className={`box-border caret-transparent min-h-[auto] min-w-[auto] text-left md:min-h-0 md:min-w-0 hover:text-neutral-600 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid ${props.containerVariant}`}
    >
      <a className="text-sm items-center box-border caret-transparent flex justify-start leading-[21px] pr-5 md:pr-0">
        {props.title}
        <span className="text-neutral-500 text-[10px] box-border caret-transparent block leading-[15px] min-h-[auto] min-w-[auto] ml-2 md:min-h-0 md:min-w-0 hover:text-neutral-600 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
          <img
            src={props.iconSrc}
            alt={props.iconAlt}
            className="caret-transparent inline-block h-2.5"
          />
        </span>
      </a>
      <section
        className={`box-border caret-transparent hidden max-h-0 w-full pl-5 hover:text-neutral-600 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid ${props.sectionVariant}`}
      >
        <ul className="box-border caret-transparent pl-0 hover:text-neutral-600 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
          {props.menuItems.map((item, index) => (
            <li
              key={index}
              className="text-black text-sm box-border caret-transparent leading-[21px] hover:text-neutral-900 hover:bg-orange-500/10 hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-orange-500 hover:rounded-none hover:border-l-4 hover:border-r-0 hover:border-y-0 hover:border-solid"
            >
              <a
                className="box-border caret-transparent block py-1"
                href={item.href}
              >
                {item.text}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};
