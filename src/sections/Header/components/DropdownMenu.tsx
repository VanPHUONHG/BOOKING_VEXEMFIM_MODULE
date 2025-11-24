export type DropdownMenuProps = {
  label: string;
  iconSrc: string;
  iconClassName: string;
  dropdownClassName: string;
  sections: Array<{
    title?: string;
    titleHref?: string;
    items: Array<{
      href: string;
      text: string;
      imageUrl?: string;
      imageAlt?: string;
      rating?: string;
      ageRating?: string;
      hasFilmTag?: boolean;
    }>;
    listClassName: string;
  }>;
};

export const DropdownMenu = (props: DropdownMenuProps) => {
  return (
    <div className="relative box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
      <div className="box-border caret-transparent text-left px-3 hover:text-orange-500 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
        <a
          className={
            props.label === "Phim"
              ? "text-sm items-center box-border caret-transparent flex justify-between leading-[21px] pr-5 py-7 md:pr-0 hover:text-orange-500 text-neutral-600 md:text-orange-500"
              : "text-sm items-center box-border caret-transparent flex justify-between leading-[21px] pr-5 py-7 md:pr-0 hover:text-orange-500 capitalize"
          }
        >
          {props.label}
          <span className="text-neutral-500 text-[10px] box-border caret-transparent block leading-[15px] md:hidden hover:text-neutral-600 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
            <i className="italic box-border caret-transparent hover:text-neutral-500 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid"></i>
          </span>
          <span className={props.iconClassName}>
            <img
              src={props.iconSrc}
              alt="Icon"
              className={
                props.label === "Phim"
                  ? "caret-transparent inline-block h-2.5 text-neutral-500 md:text-orange-500"
                  : "caret-transparent inline-block h-2.5"
              }
            />
          </span>
        </a>
        <div className={props.dropdownClassName}>
          <div
            className={
              props.label === "Phim"
                ? "box-border caret-transparent hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-solid text-neutral-600 bg-white shadow-[rgba(0,0,0,0.08)_0px_6px_16px_0px,rgba(0,0,0,0.12)_0px_3px_6px_-4px,rgba(0,0,0,0.05)_0px_9px_28px_8px] min-w-[250px] border px-6 py-4 rounded-bl rounded-br rounded-tl rounded-tr border-solid border-white md:text-orange-500 hover:text-neutral-700 hover:bg-neutral-100 hover:shadow-[rgba(0,0,0,0.08)_0px_6px_16px_0px,rgba(0,0,0,0.12)_0px_3px_6px_-4px,rgba(0,0,0,0.05)_0px_9px_28px_8px] hover:border hover:rounded-bl hover:rounded-br hover:rounded-tl hover:rounded-tr hover:border-neutral-100"
                : props.label === "Rạp/Giá vé"
                  ? "box-border caret-transparent hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-solid absolute hidden left-[-45px] z-[800] top-[65px] hover:text-neutral-600 hover:bg-transparent hover:shadow-none hover:border-gray-200 hover:rounded-none hover:border-0"
                  : "box-border caret-transparent hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-solid absolute hidden left-[-45px] z-[800] top-[65px] hover:text-neutral-600 hover:bg-transparent hover:shadow-none hover:border-gray-200 hover:rounded-none hover:border-0"
            }
          >
            {props.label === "Rạp/Giá vé" ? (
              <div className="box-border caret-transparent hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-solid bg-white shadow-[rgba(0,0,0,0.08)_0px_6px_16px_0px,rgba(0,0,0,0.12)_0px_3px_6px_-4px,rgba(0,0,0,0.05)_0px_9px_28px_8px] min-w-[250px] text-center border rounded-bl rounded-br rounded-tl rounded-tr border-solid border-white hover:text-neutral-600 hover:bg-neutral-100 hover:shadow-[rgba(0,0,0,0.08)_0px_6px_16px_0px,rgba(0,0,0,0.12)_0px_3px_6px_-4px,rgba(0,0,0,0.05)_0px_9px_28px_8px] hover:border hover:rounded-bl hover:rounded-br hover:rounded-tl hover:rounded-tr hover:border-neutral-100">
                {props.sections.map((section, sectionIndex) => (
                  <ul key={sectionIndex} className={section.listClassName}>
                    {section.items.map((item, itemIndex) => (
                      <li
                        key={itemIndex}
                        className="text-black text-sm box-border caret-transparent leading-[21px] hover:text-orange-500 hover:bg-orange-500/10 hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-orange-500 hover:rounded-none hover:border-l-4 hover:border-r-0 hover:border-y-0 hover:border-solid"
                      >
                        <a
                          href={item.href}
                          className="box-border caret-transparent block py-2"
                        >
                          {item.text}
                        </a>
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            ) : props.label === "Phim" ? (
              props.sections.map((section, sectionIndex) => (
                <div
                  key={sectionIndex}
                  className="box-border caret-transparent hover:text-neutral-600 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid"
                >
                  <div className="box-border caret-transparent hover:text-neutral-600 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
                    <span className="box-border caret-transparent border-sky-700 border-l-4 border-solid hover:text-neutral-600 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-sky-800 hover:rounded-none hover:border-l-104 hover:border-r-0 hover:border-y-0 hover:border-solid"></span>
                    <a
                      type="button"
                      href={section.titleHref}
                      className="text-zinc-800 box-border caret-transparent uppercase pl-2 hover:text-orange-500"
                    >
                      {section.title}
                    </a>
                  </div>
                  <ul className={section.listClassName}>
                    {section.items.map((item, itemIndex) => (
                      <li
                        key={itemIndex}
                        className="text-black text-sm box-border caret-transparent leading-[21px] py-2 hover:text-neutral-900 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid"
                      >
                        <div className="relative box-border caret-transparent inline-block max-w-full text-nowrap w-[140px] hover:text-black hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid">
                          <div className="box-border caret-transparent inline-block max-w-full text-nowrap overflow-hidden rounded-bl rounded-br rounded-tl rounded-tr">
                            <div className="relative box-border caret-transparent max-w-full object-cover text-nowrap rounded-bl rounded-br rounded-tl rounded-tr">
                              {item.hasFilmTag && (
                                <div className="absolute box-border caret-transparent text-nowrap z-[100] right-1 top-1">
                                  <img
                                    alt="Film Tag"
                                    src="https://c.animaapp.com/mia11x88YzfQBE/assets/film-tag.8f085a74.png"
                                    className="text-transparent aspect-[auto_34_/_62] box-border max-w-full text-nowrap w-[34px]"
                                  />
                                </div>
                              )}
                              <a
                                href={item.href}
                                className="box-border caret-transparent text-nowrap"
                              >
                                <img
                                  alt={item.imageAlt}
                                  src={item.imageUrl}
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
                                    {item.rating}
                                  </span>
                                </p>
                              </div>
                              {item.ageRating && (
                                <div className="absolute box-border caret-transparent text-nowrap right-1.5 bottom-1.5">
                                  <span className="text-white font-bold bg-orange-500 box-border caret-transparent text-nowrap px-1 py-0.5 rounded-bl rounded-br rounded-tl rounded-tr">
                                    {item.ageRating}
                                  </span>
                                </div>
                              )}
                            </div>
                          </div>
                          <div className="relative text-zinc-800 text-base font-bold box-border caret-transparent leading-[25.6px] capitalize text-nowrap w-32 mt-2">
                            <a
                              type="button"
                              href={item.href}
                              className="text-sm font-semibold box-border caret-transparent flow-root text-ellipsis w-[140px] overflow-hidden"
                            >
                              {item.text}
                            </a>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ))
            ) : (
              <div className="box-border caret-transparent hover:text-neutral-600 hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-solid bg-white shadow-[rgba(0,0,0,0.08)_0px_6px_16px_0px,rgba(0,0,0,0.12)_0px_3px_6px_-4px,rgba(0,0,0,0.05)_0px_9px_28px_8px] min-w-[200px] text-center border rounded-bl rounded-br rounded-tl rounded-tr border-solid border-white hover:bg-neutral-100 hover:shadow-[rgba(0,0,0,0.08)_0px_6px_16px_0px,rgba(0,0,0,0.12)_0px_3px_6px_-4px,rgba(0,0,0,0.05)_0px_9px_28px_8px] hover:border hover:rounded-bl hover:rounded-br hover:rounded-tl hover:rounded-tr hover:border-neutral-100">
                {props.sections.map((section, sectionIndex) => (
                  <ul key={sectionIndex} className={section.listClassName}>
                    {section.items.map((item, itemIndex) => (
                      <li
                        key={itemIndex}
                        className="text-black text-sm box-border caret-transparent leading-[21px] capitalize hover:text-orange-500 hover:bg-orange-500/10 hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-orange-500 hover:rounded-none hover:border-l-4 hover:border-r-0 hover:border-y-0 hover:border-solid"
                      >
                        <a
                          href={item.href}
                          className="box-border caret-transparent block py-2"
                        >
                          {item.text}
                        </a>
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
