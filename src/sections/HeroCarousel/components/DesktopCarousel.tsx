// DesktopCarousel.tsx
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

// IMPORT CSS BẮT BUỘC
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/autoplay";

export const DesktopCarousel = () => {
  const slides = [
    {
      href: "https://www.galaxycine.vn/khuyen-mai/tai-momo--nhap-ma-momogalaxy-nhan-qua-mua-bap-nuoc-mien-phi/",
      imageUrl: "https://c.animaapp.com/mia11x88YzfQBE/assets/momo-galaxy-3_1756958677195.jpg",
      alt: "Galaxy Cinema Và MoMo Tặng Bắp Nước Miễn Phí",
    },
    {
      href: "https://www.galaxycine.vn/khuyen-mai/voucher-giam-khung-danh-tang-cac-stars/",
      imageUrl: "https://c.animaapp.com/mia11x88YzfQBE/assets/galaxy-x-shopee-pay-3_1759221319421.jpg",
      alt: "Voucher ShopeePay Giảm 50K",
    },
    {
      href: "https://www.galaxycine.vn/khuyen-mai/imax-treasure-hunt-khoi-hanh--san-lung--chinh-phuc/",
      imageUrl: "https://c.animaapp.com/mia11x88YzfQBE/assets/imax-treasure-hunt--s4_1758703859745.jpg",
      alt: "IMAX Hunter",
    },
    {
      href: "https://www.galaxycine.vn/dat-ve/cuoi-vo-cho-cha",
      imageUrl: "https://c.animaapp.com/mia11x88YzfQBE/assets/cuoi-vo-cho-cha-2048_1761896528252.jpg",
      alt: "Cưới Vợ Cho Cha",
    },
  ];

  return (
    <div className="relative hidden md:block hero-carousel w-full">

      {/* Custom CSS */}
      <style>{`
  /* === NÚT CHUYỂN SLIDE HIGH-TECH NEON === */
  .hero-carousel .swiper-button-prev,
  .hero-carousel .swiper-button-next {
    width: 58px;
    height: 58px;
    background: rgba(255, 255, 255, 0.1);
    border: 1px solid rgba(255, 165, 0, 0.35); /* Viền neon cam */
    backdrop-filter: blur(8px);
    border-radius: 9999px;
    color: #fff;
    transition: all 0.3s ease;
    box-shadow:
      0 0 8px rgba(255, 165, 0, 0.25),
      inset 0 0 8px rgba(255, 165, 0, 0.15);
  }

  .hero-carousel .swiper-button-prev:after,
  .hero-carousel .swiper-button-next:after {
    font-size: 22px;
    font-weight: bold;
    text-shadow: 0 0 6px rgba(255,165,0,0.75);
  }

  /* === HIỆU ỨNG HOVER === */
  .hero-carousel .swiper-button-prev:hover,
  .hero-carousel .swiper-button-next:hover {
    background: rgba(255,165,0,0.25);
    transform: scale(1.18);
    border-color: rgba(255,165,0,0.55);
    box-shadow:
      0 0 12px rgba(255,165,0,0.6),
      0 0 28px rgba(255,165,0,0.5),
      inset 0 0 12px rgba(255,165,0,0.35);
  }

  /* === PAGINATION DOTS === */
  .hero-carousel .swiper-pagination-bullet {
    width: 12px;
    height: 12px;
    background: rgba(255,255,255,0.4);
    border: 1px solid rgba(255,165,0,0.4);
    transition: all 0.25s ease;
  }

  .hero-carousel .swiper-pagination-bullet-active {
    background: #ffa500;
    opacity: 1;
    transform: scale(1.25);
    box-shadow: 0 0 10px rgba(255,165,0,0.8);
  }
`}</style>


      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        loop={true}
        spaceBetween={0}
        slidesPerView={1}
        className="w-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <a href={slide.href} className="block">
              <img
                alt={slide.alt}
                src={slide.imageUrl}
                className="w-full h-auto object-cover"
              />
            </a>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};
