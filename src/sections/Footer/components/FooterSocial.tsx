export const FooterSocial = () => {
  return (
    <div className="box-border caret-transparent grid grid-cols-[repeat(1,minmax(0px,1fr))] md:block md:grid-cols-[300px_minmax(900px,1fr)_100px]">
      <div className="box-border caret-transparent min-h-[auto] min-w-[auto] md:min-h-0 md:min-w-0">
        <div className="box-border caret-transparent mb-5">
          <img
            alt="Galaxy - Cinema"
            src="https://c.animaapp.com/mia11x88YzfQBE/assets/glx-footer.svg"
            className="text-transparent aspect-[auto_94_/_42] box-border max-w-full w-[94px]"
          />
        </div>
        <ul className="box-border caret-transparent list-none pl-0">
          <li className="box-border caret-transparent inline-block mx-[5px]">
            <a
              href="https://www.facebook.com/galaxycinevn"
              className="shadow-[rgba(194,120,16,0.05)_0px_76.8px_128px_0px] box-border caret-transparent"
            >
              <img
                src="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-15.svg"
                alt="Icon"
                className="text-stone-300 text-[32px] caret-transparent inline-block h-8 leading-[48px]"
              />
            </a>
          </li>
          <li className="box-border caret-transparent inline-block mx-[5px]">
            <a
              href="https://www.youtube.com/user/galaxymovies"
              className="shadow-[rgba(194,120,16,0.05)_0px_76.8px_128px_0px] box-border caret-transparent"
            >
              <img
                src="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-16.svg"
                alt="Icon"
                className="text-stone-300 text-[32px] caret-transparent inline-block h-8 leading-[48px]"
              />
            </a>
          </li>
          <li className="box-border caret-transparent inline-block mx-[5px]">
            <a
              href="https://www.instagram.com/galaxycinema"
              className="shadow-[rgba(194,120,16,0.05)_0px_76.8px_128px_0px] box-border caret-transparent"
            >
              <img
                src="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-17.svg"
                alt="Icon"
                className="text-stone-300 text-[32px] caret-transparent inline-block h-8 leading-[48px]"
              />
            </a>
          </li>
        </ul>
        <div className="box-border caret-transparent mt-5">
          <a
            href="http://online.gov.vn/Home/WebDetails/5005"
            className="box-border caret-transparent"
          >
            <img
              alt="Logo Trade"
              src="https://c.animaapp.com/mia11x88YzfQBE/assets/glx_trade.61f6c35c.png"
              className="text-transparent aspect-[auto_150_/_57] box-border max-w-full w-[150px]"
            />
          </a>
        </div>
      </div>
    </div>
  );
};
