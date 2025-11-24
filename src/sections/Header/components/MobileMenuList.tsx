import { MobileMenuItem } from "./MobileMenuItem";

export const MobileMenuList = () => {
  return (
    <ul className="items-start box-border caret-transparent flex flex-col h-full justify-start list-none min-h-[auto] min-w-[auto] pl-0 md:min-h-0 md:min-w-0">
      <MobileMenuItem
        title="Phim"
        iconSrc="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-3.svg"
        iconAlt="Icon"
        menuItems={[
          { text: "Phim đang chiếu" },
          { text: "Phim sắp chiếu" },
          { text: "Phim IMAX" },
        ]}
        sectionVariant="overflow-hidden"
        containerVariant="capitalize pb-2"
      />
      <MobileMenuItem
        title="Star Shop"
        iconSrc="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-3.svg"
        iconAlt="Icon"
        menuItems={[
          { text: "Seasonal Merchandise" },
          { text: "Movie Merchandise" },
        ]}
        sectionVariant="hidden max-h-0 w-full overflow-hidden pl-5 hover:text-neutral-600 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid"
        containerVariant="capitalize pb-2"
      />
      <MobileMenuItem
        title="Góc điện ảnh"
        iconSrc="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-3.svg"
        iconAlt="Icon"
        menuItems={[
          { text: "Thể loại phim" },
          { text: "Diễn Viên" },
          { text: "Đạo Diễn" },
          { text: "Bình Luận Phim" },
          { text: "Blog Điện Ảnh" },
        ]}
        sectionVariant="hidden max-h-0 w-full overflow-hidden pl-5 hover:text-neutral-600 hover:bg-transparent hover:shadow-none hover:outline-offset-0 hover:outline-0 hover:no-underline hover:decoration-solid hover:decoration-auto hover:border-gray-200 hover:rounded-none hover:border-0 hover:border-solid"
        containerVariant="capitalize pb-2"
      />
      <MobileMenuItem
        title="Sự Kiện"
        iconSrc="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-3.svg"
        iconAlt="Icon"
        menuItems={[{ text: "Ưu đãi" }, { text: "Phim Hay Tháng" }]}
        sectionVariant=""
        containerVariant="capitalize pb-2"
      />
      <MobileMenuItem
        title="Rạp / Giá Vé"
        iconSrc="https://c.animaapp.com/mia11x88YzfQBE/assets/icon-3.svg"
        iconAlt="Icon"
        menuItems={[
          { text: "Galaxy Nguyễn Du" },
          { text: "Galaxy Sala" },
          { text: "Galaxy Tân Bình" },
          { text: "Galaxy Kinh Dương Vương" },
          { text: "Galaxy Quang Trung" },
          { text: "Galaxy Bến Tre" },
          { text: "Galaxy Mipec Long Biên" },
          { text: "Galaxy Đà Nẵng" },
          { text: "Galaxy Cà Mau" },
          { text: "Galaxy Trung Chánh" },
          { text: "Galaxy Huỳnh Tấn Phát" },
          { text: "Galaxy Vinh" },
          { text: "Galaxy Hải Phòng" },
          { text: "Galaxy Nguyễn Văn Quá" },
          { text: "Galaxy Buôn Ma Thuột" },
          { text: "Galaxy Long Xuyên" },
          { text: "Galaxy Co.opXtra Linh Trung" },
          { text: "Galaxy Nha Trang Center" },
          { text: "Galaxy Trường Chinh" },
          { text: "Galaxy GO! Mall Bà Rịa" },
          { text: "Galaxy Aeon Tân An" },
          { text: "Galaxy Cine+ Gold Coast Nha Trang" },
          { text: "Galaxy Cine+ Thiso Phan Huy Ích" },
          { text: "Galaxy Aeon Mall Huế" },
          { text: "Galaxy Parc Mall Q8" },
        ]}
        sectionVariant="hidden h-[380px] max-h-0 w-full overflow-scroll pl-5 pb-4 md:h-[400px]"
        containerVariant="max-h-min"
      />
    </ul>
  );
};
