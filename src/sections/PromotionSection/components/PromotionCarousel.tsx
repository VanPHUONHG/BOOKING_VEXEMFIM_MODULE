import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';


export const PromotionCarousel = () => {
  const promotions = [
    {
      href: "/khuyen-mai/snack-du-vi---xem-phim-hay-het-y/",
      imageUrl: "https://c.animaapp.com/mia11x88YzfQBE/assets/750_1742541048119.jpg",
      title: "Snack Đủ Vị - Xem Phim Hay Hết Ý"
    },
    {
      href: "/khuyen-mai/ngay-tri-an-cua-galaxy-cinema---ngay-thu-hai-dau-tien-moi-thang/",
      imageUrl: "https://c.animaapp.com/mia11x88YzfQBE/assets/750_1761720681370.jpg",
      title: "Ngày Tri Ân Của Galaxy Cinema - Ngày Thứ Hai ĐẦU TIÊN Mỗi Tháng"
    },
    {
      href: "/khuyen-mai/gia-ve-u22---dong-gia-45k/",
      imageUrl: "https://c.animaapp.com/mia11x88YzfQBE/assets/giaveu22-digital-1800x1200_1700731546949.jpg",
      title: "Giá Vé U22 - Chỉ Từ 45k"
    },
    {
      href: "/khuyen-mai/tie-chi-phan-loai-phim-theo-lua-tuoi-cap-nhat-moi-tu-cuc-dien-anh/",
      imageUrl: "https://c.animaapp.com/mia11x88YzfQBE/assets/quy-dinh-do-tuoi-digital-1350x900_1684835377244.jpg",
      title: "Tiêu Chí Phân Loại Phim Theo Lứa Tuổi"
    },
    {
      href: "/khuyen-mai/bap-ngot-vi-com--huong-vi-mua-thu-ha-noi-giua-long-rap-chieu/",
      imageUrl: "https://c.animaapp.com/mia11x88YzfQBE/assets/750_1761895941771.jpg",
      title: "Bắp Ngọt Vị Cốm – Hương Vị Mùa Thu Hà Nội Giữa Lòng Rạp Chiếu"
    },
    {
      href: "/khuyen-mai/imax-treasure-hunt-khoi-hanh--san-lung--chinh-phuc/",
      imageUrl: "https://c.animaapp.com/mia11x88YzfQBE/assets/imax-treasure-hunt-3_1758703263482.jpg",
      title: "IMAX Treasure Hunt: Khởi Hành – Săn Lùng – Chinh Phục"
    },
    {
      href: "/khuyen-mai/tai-momo--nhap-ma-momogalaxy-nhan-qua-mua-bap-nuoc-mien-phi/",
      imageUrl: "https://c.animaapp.com/mia11x88YzfQBE/assets/momo-galaxy-1_1756958473463.jpg",
      title: "Galaxy Cinema Và MoMo Tặng Bắp Nước Miễn Phí"
    },
    {
      href: "/khuyen-mai/zalopay-tang-25k-khi-dat-ve-galaxy/",
      imageUrl: "https://c.animaapp.com/mia11x88YzfQBE/assets/zalopay-1_1756131251308.jpg",
      title: "Zalopay Giảm Đến 30% Khi Mua Vé Galaxy Cinema"
    },
    {
      href: "/khuyen-mai/tai-app-liobank-giam-ngay-60k-khi-mua-ve-xem-phim-tai-galaxy/",
      imageUrl: "https://c.animaapp.com/mia11x88YzfQBE/assets/lio-t9-galaxy-banner-app-1800x1200_1758894324797.jpg",
      title: "Tải App Liobank Giảm Ngay 60k Khi Mua Vé Xem Phim Tại Galaxy"
    },
    {
      href: "/khuyen-mai/voucher-giam-khung-danh-tang-cac-stars/",
      imageUrl: "https://c.animaapp.com/mia11x88YzfQBE/assets/shopee-3_1762251236100.jpg",
      title: "Voucher ShopeePay Giảm Đến 50K Dành Tặng Các Stars!"
    },
    {
      href: "/khuyen-mai/happy-day---ve-chi-tu-45k/",
      imageUrl: "https://c.animaapp.com/mia11x88YzfQBE/assets/750_1713257524954.jpg",
      title: "Happy Day - Vé Chỉ Từ 45K"
    },
    {
      href: "/khuyen-mai/uu-dai-thanh-vien-galaxy-cinema-2025/",
      imageUrl: "https://c.animaapp.com/mia11x88YzfQBE/assets/bangqltv-digital-1350x900_1737516330683.jpg",
      title: "Ưu Đãi Thành Viên Galaxy Cinema 2025"
    },
    {
      href: "/khuyen-mai/u22-vui-ve---bap-nuoc-sieu-hat-de/",
      imageUrl: "https://c.animaapp.com/mia11x88YzfQBE/assets/750_1762937893398.jpg",
      title: "U22 Vui Vẻ - Bắp Nước Siêu Hạt Dẻ"
    }
  ];

  return (
    <div className="relative box-border caret-transparent promotion-carousel">
      <style>{`
        .promotion-carousel .swiper-button-prev,
        .promotion-carousel .swiper-button-next {
          width: 40px;
          height: 40px;
          background: rgba(0, 0, 0, 0.5);
          border-radius: 50%;
          color: white;
          z-index: 10;
        }
        
        .promotion-carousel .swiper-button-prev:after,
        .promotion-carousel .swiper-button-next:after {
          font-size: 16px;
          font-weight: bold;
        }
        
        .promotion-carousel .swiper-button-prev {
          left: 10px;
        }
        
        .promotion-carousel .swiper-button-next {
          right: 10px;
        }
        
        .promotion-carousel .swiper-button-disabled {
          opacity: 0.35;
          cursor: not-allowed;
        }
        
        .promotion-carousel .swiper-slide {
          text-align: center;
        }
      `}</style>
      
      <Swiper
        modules={[Navigation, Autoplay]}
        navigation
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        loop={true}
        spaceBetween={20}
        slidesPerView={1}
        breakpoints={{
          640: {
            slidesPerView: 2,
            spaceBetween: 20,
          },
          768: {
            slidesPerView: 3,
            spaceBetween: 20,
          },
          1024: {
            slidesPerView: 3,
            spaceBetween: 20,
          },
        }}
        className="w-full px-0 md:px-[50px]"
      >
        {promotions.map((promo, index) => (
          <SwiperSlide key={index}>
            <a href={promo.href} className="block text-center">
              <img
                alt={promo.title}
                src={promo.imageUrl}
                className="w-full aspect-[255/148] object-cover rounded-md mb-2 px-5"
              />
              <span className="font-bold block mt-4">{promo.title}</span>
            </a>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};
