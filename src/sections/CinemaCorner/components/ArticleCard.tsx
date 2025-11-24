export type ArticleCardProps = {
  variant: string;
  articles: Array<{
    href: string;
    imageUrl: string;
    imageAlt: string;
    title: string;
    commentCount: number;
  }>;
};

export const ArticleCard = (props: ArticleCardProps) => {
  if (props.variant === "single") {
    const article = props.articles[0];
    return (
      <article className="box-border caret-transparent flex flex-col gap-y-4 text-start md:text-center">
        <aside className="box-border caret-transparent text-start md:text-center max-h-[476px]">
          <a
            href={article.href}
            className="box-border caret-transparent text-start md:text-center"
          >
            <img
              alt={article.imageAlt}
              src={article.imageUrl}
              className="text-transparent box-border blur-0 max-w-full object-cover text-start rounded-lg md:h-full md:text-center md:rounded-bl md:rounded-br md:rounded-tl md:rounded-tr aspect-[auto_445_/_300] h-[232px] max-h-[400px] w-full"
            />
          </a>
          <aside className="box-border caret-transparent text-left mt-4 md:mt-7">
            <a
              href={article.href}
              className="box-border caret-transparent overflow-hidden hover:text-sky-700 text-xl font-bold leading-[30px]"
            >
              {article.title}
            </a>
            <div className="box-border caret-transparent flex mt-2">
              <button
                type="button"
                className="text-white text-[10px] bg-blue-500 caret-transparent block h-5 text-center mr-2 px-3 py-0 rounded-bl rounded-br rounded-tl rounded-tr hover:bg-blue-800 leading-[15px]"
              >
                <img
                  src="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-13.svg"
                  alt="Icon"
                  className="caret-transparent inline-block h-2.5"
                />
                Thích
              </button>
              <button className="text-[10px] bg-gray-200 caret-transparent block h-5 text-center mr-2 px-3 py-0 rounded-bl rounded-br rounded-tl rounded-tr text-zinc-800 leading-[15px]">
                <img
                  src="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-14.svg"
                  alt="Icon"
                  className="caret-transparent inline-block h-2.5"
                />
                {article.commentCount}
              </button>
            </div>
          </aside>
        </aside>
      </article>
    );
  }

  return (
    <article className="box-border caret-transparent flex flex-col gap-y-4 text-start md:text-center">
      {props.articles.map((article, index) => (
        <aside
          key={index}
          className="box-border caret-transparent gap-x-2 flex max-h-20 text-start w-full md:max-h-[150px] md:text-center"
        >
          <a
            href={article.href}
            className="box-border caret-transparent block text-start w-[30%] md:text-center md:w-[35%]"
          >
            <img
              alt={article.imageAlt}
              src={article.imageUrl}
              className="text-transparent aspect-[auto_195_/_150] box-border blur-0 h-[75px] max-w-full object-cover text-start w-[120px] rounded-lg md:h-full md:text-center md:w-[195px] md:rounded-bl md:rounded-br md:rounded-tl md:rounded-tr"
            />
          </a>
          <aside className="relative text-zinc-800 font-bold box-border caret-transparent leading-[19.2px] text-left capitalize w-[70%] md:w-[65%]">
            <a
              href={article.href}
              className="text-sm font-normal box-border caret-transparent flow-root leading-[21px] text-ellipsis overflow-hidden md:text-xl md:font-bold md:leading-[30px] hover:text-sky-700"
            >
              {article.title}
            </a>
            <div className="box-border caret-transparent flex mt-2">
              <button
                type="button"
                className="text-white text-[10px] bg-blue-500 caret-transparent block h-5 text-center normal-case mr-2 px-3 py-0 rounded-bl rounded-br rounded-tl rounded-tr hover:bg-blue-800"
              >
                <img
                  src="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-13.svg"
                  alt="Icon"
                  className="caret-transparent inline-block h-2.5"
                />
                Thích
              </button>
              <button className="text-[10px] bg-gray-200 caret-transparent block h-5 text-center normal-case mr-2 px-3 py-0 rounded-bl rounded-br rounded-tl rounded-tr">
                <img
                  src="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-14.svg"
                  alt="Icon"
                  className="caret-transparent inline-block h-2.5"
                />
                {article.commentCount}
              </button>
            </div>
          </aside>
        </aside>
      ))}
    </article>
  );
};
