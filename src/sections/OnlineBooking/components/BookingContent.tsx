export const BookingContent = () => {
  return (
    <div className="items-center box-border caret-transparent flex min-h-0 min-w-0 px-7 md:min-h-[auto] md:min-w-[auto]">
      <div className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
        <h1 className="text-white text-3xl box-border caret-transparent leading-9 mb-4">
          Đặt Vé Online - Không Lo Trễ Nải
        </h1>
        <p className="text-white text-sm box-border caret-transparent leading-[21px] mb-5">
          Ghét đông đúc ồn ào? Lười xếp hàng mua vé? Hãy quên đi cách mua vé
          giấy truyền thống tốn thời gian hay xếp hàng lấy vé online phiền toái.
        </p>
        <div className="items-end box-border caret-transparent flex">
          <span className="box-border caret-transparent block min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
            <img
              alt="Icon QR"
              src="https://c.animaapp.com/mia11x88YzfQBE/assets/glx-qr-code-1.218ae7da.svg"
              className="text-transparent aspect-[auto_150_/_150] box-border max-w-full w-[150px]"
            />
          </span>
          <span className="text-white text-sm font-light box-border caret-transparent block leading-[21px] min-h-0 min-w-0 m-4 md:min-h-[auto] md:min-w-[auto]">
            <i className="italic box-border caret-transparent">OR</i>
          </span>
          <ul className="box-border caret-transparent list-none min-h-0 min-w-0 pl-0 md:min-h-[auto] md:min-w-[auto]">
            <li className="box-border caret-transparent inline-block">
              <a
                href="https://apps.apple.com/vn/app/id593312549"
                className="box-border caret-transparent inline-block"
              >
                <img
                  alt="Icon App Store"
                  src="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-ios-app-store.65ed00df.svg"
                  className="text-transparent aspect-[auto_140_/_120] box-border max-w-full"
                />
              </a>
            </li>
            <li className="box-border caret-transparent inline-block ml-1">
              <a
                href="https://play.google.com/store/apps/details?id=com.galaxy.cinema&hl=vi"
                className="box-border caret-transparent inline-block"
              >
                <img
                  alt="Icon Google App Store"
                  src="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-google-app-store.f4c38402.svg"
                  className="text-transparent aspect-[auto_150_/_140] box-border max-w-full"
                />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};
