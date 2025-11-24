import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';

export const MobileCarousel = () => {
  const slides = [
    {
      href: "https://www.galaxycine.vn/khuyen-mai/tai-momo--nhap-ma-momogalaxy-nhan-qua-mua-bap-nuoc-mien-phi/",
      imageUrl: "https://c.animaapp.com/mia11x88YzfQBE/assets/momo-galaxy-1_1756958685383.jpg",
      alt: "Galaxy Cinema Và MoMo Tặng Bắp Nước Miễn Phí"
    },
    {
      href: "https://www.galaxycine.vn/khuyen-mai/voucher-giam-khung-danh-tang-cac-stars",
      imageUrl: "https://c.animaapp.com/mia11x88YzfQBE/assets/shopee-3_1762251115531.jpg",
      alt: "Voucher ShopeePay Giảm 50K Dành Tặng Các Stars!"
    },
    {
      href: "https://www.galaxycine.vn/khuyen-mai/imax-treasure-hunt-khoi-hanh--san-lung--chinh-phuc",
      imageUrl: "https://c.animaapp.com/mia11x88YzfQBE/assets/imax-treasure-hunt-3_1758703877923.jpg",
      alt: "IMAX Hunter"
    },
    {
      href: "https://www.galaxycine.vn/dat-ve/cuoi-vo-cho-cha",
      imageUrl: "https://c.animaapp.com/mia11x88YzfQBE/assets/cuoi-vo-cho-cha-750_1761896529311.jpg",
      alt: "Cưới Vợ Cho Cha"
    },
    {
      href: "https://www.galaxycine.vn/dat-ve/the-first-ride",
      imageUrl: "https://c.animaapp.com/mia11x88YzfQBE/assets/anh-trai-say-xe-750_1763524199943.jpg",
      alt: "Anh Trai Say Xe"
    },
    {
      href: "https://www.galaxycine.vn/dat-ve/truy-tim-long-dien-huong",
      imageUrl: "https://c.animaapp.com/mia11x88YzfQBE/assets/long-dien-huong-750_1763019006150.jpg",
      alt: "Long Diên Hương"
    },
    {
      href: "https://www.galaxycine.vn/dat-ve/wicked-2",
      imageUrl: "https://c.animaapp.com/mia11x88YzfQBE/assets/wicked-2-750_1763448129952.jpg",
      alt: "Wicked 2"
    },
    {
      href: "https://www.galaxycine.vn/khuyen-mai/tai-app-liobank-giam-ngay-60k-khi-mua-ve-xem-phim-tai-galaxy",
      imageUrl: "https://c.animaapp.com/mia11x88YzfQBE/assets/lio-t9-galaxy-banner-app-1800x1200_1758894544587.jpg",
      alt: "Galaxy x Liobank"
    },
    {
      href: "https://www.galaxycine.vn/khuyen-mai/zalopay-tang-25k-khi-dat-ve-galaxy",
      imageUrl: "https://c.animaapp.com/mia11x88YzfQBE/assets/zalopay-1_1756131580360.jpg",
      alt: "ZaloPay Khao Cả Năm"
    }
  ];

  return (
    <div className="relative box-border caret-transparent block md:hidden mobile-carousel">
      <style>{`
        /* NÚT CHUYỂN SLIDE ĐẸP HƠN: VỊ TRÍ GẦN CẠNH, HÌNH TRÒN MỀM MÁI, ICON SẠCH SẼ */
        .hero-carousel .swiper-button-prev,
        .hero-carousel .swiper-button-next {
          width: 44px;
          height: 44px;
          background: rgba(255, 255, 255, 0.15); /* Nền trắng mờ nhẹ, dễ nhìn hơn đen */
          backdrop-filter: blur(10px); /* Hiệu ứng blur cho hiện đại */
          border: 1px solid rgba(255, 255, 255, 0.2); /* Viền mỏng tinh tế */
          border-radius: 50%;
          color: white;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); /* Transition mượt mà hơn */
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 10;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1); /* Bóng nhẹ cho chiều sâu */
          margin: 0 12px; /* Khoảng cách từ cạnh màn hình */
        }

        /* VỊ TRÍ NÚT: GẮN VÀO CẠNH SLIDE */
        .hero-carousel .swiper-button-prev {
          left: 12px; /* Gần cạnh trái hơn */
          top: 50%;
          transform: translateY(-50%);
        }

        .hero-carousel .swiper-button-next {
          right: 12px; /* Gần cạnh phải hơn */
          top: 50%;
          transform: translateY(-50%);
        }

        /* ICON TRONG NÚT: LỚN HƠN, SẠCH HƠN */
        .hero-carousel .swiper-button-prev::after,
        .hero-carousel .swiper-button-next::after {
          font-size: 18px;
          font-weight: 300; /* Nhẹ hơn, không bold nặng nề */
          line-height: 1; /* Căn chỉnh chính xác */
          opacity: 0.9;
        }

        /* HOVER: MỀM MÁI, SCALE NHẸ, MÀU SÁNG HƠN */
        .hero-carousel .swiper-button-prev:hover,
        .hero-carousel .swiper-button-next:hover {
          background: rgba(255, 255, 255, 0.25); /* Sáng hơn khi hover */
          transform: translateY(-50%) scale(1.05); /* Scale nhẹ, giữ vị trí */
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15); /* Bóng đậm hơn */
          border-color: rgba(255, 255, 255, 0.4);
        }

        /* ACTIVE STATE: NHẤN XUỐNG */
        .hero-carousel .swiper-button-prev:active,
        .hero-carousel .swiper-button-next:active {
          transform: translateY(-50%) scale(0.95); /* Nhấn xuống nhẹ */
          background: rgba(255, 255, 255, 0.3);
        }

        /* PAGINATION DOTS: LỚN HƠN, MỀM MÁI HƠN */
        .hero-carousel .swiper-pagination {
          bottom: 20px; /* Cách đáy xa hơn một chút */
        }

        .hero-carousel .swiper-pagination-bullet {
          width: 12px;
          height: 12px;
          background: rgba(255, 255, 255, 0.4); /* Mờ hơn */
          border-radius: 50%;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          margin: 0 6px; /* Khoảng cách dots */
          opacity: 0.7;
        }

        .hero-carousel .swiper-pagination-bullet-active {
          opacity: 1;
          background: rgba(255, 255, 255, 1); /* Trắng sáng */
          transform: scale(1.3); /* Lớn hơn một chút */
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2); /* Bóng nhẹ cho active */
        }

        /* ẨN NÚT TRÊN MOBILE NẾU MUỐN (TÙY CHỌN), NHƯNG GIỮ VÌ YÊU CẦU */
        @media (max-width: 480px) {
          .hero-carousel .swiper-button-prev,
          .hero-carousel .swiper-button-next {
            width: 40px;
            height: 40px;
            margin: 0 8px;
          }

          .hero-carousel .swiper-button-prev::after,
          .hero-carousel .swiper-button-next::after {
            font-size: 16px;
          }
        }
      `}</style>

      <Swiper
        modules={[Pagination, Autoplay]}
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        loop={true}
        spaceBetween={0}
        slidesPerView={1}
        className="hero-carousel w-full" // Thêm class 'hero-carousel' để style áp dụng đúng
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