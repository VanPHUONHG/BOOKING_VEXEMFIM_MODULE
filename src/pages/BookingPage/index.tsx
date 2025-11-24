import { useParams } from "react-router-dom";

export const BookingPage = () => {
  const { movieSlug } = useParams();

  return (
    <div className="box-border caret-transparent min-h-screen">
      <div className="box-border caret-transparent max-w-none mx-auto px-4 py-8 md:max-w-[1200px] md:py-12">
        <div className="box-border caret-transparent mb-8">
          <span className="box-border caret-transparent border-sky-700 mr-2 border-l-4 border-solid"></span>
          <h1 className="text-xl font-medium box-border caret-transparent inline-block leading-[30px] uppercase mb-0 md:mb-4">
            Đặt vé xem phim
          </h1>
        </div>

        <div className="box-border caret-transparent gap-x-6 grid grid-cols-1 gap-y-6 md:grid-cols-[2fr_1fr]">
          {/* Movie Info Section */}
          <div className="box-border caret-transparent">
            <div className="bg-white box-border caret-transparent p-6 rounded-lg shadow-md">
              <h2 className="text-lg font-bold box-border caret-transparent mb-4">
                Thông tin phim
              </h2>
              <div className="box-border caret-transparent flex gap-4">
                <img
                  src="https://c.animaapp.com/mia11x88YzfQBE/assets/myfriendismurderer-500_1760933428907.jpg"
                  alt="Movie Poster"
                  className="w-32 h-48 object-cover rounded-lg"
                />
                <div className="box-border caret-transparent">
                  <h3 className="text-xl font-bold mb-2">Gangster Về Làng</h3>
                  <p className="text-sm text-gray-600 mb-1">
                    <strong>Thể loại:</strong> Hài, Hành động
                  </p>
                  <p className="text-sm text-gray-600 mb-1">
                    <strong>Thời lượng:</strong> 120 phút
                  </p>
                  <p className="text-sm text-gray-600 mb-1">
                    <strong>Đánh giá:</strong> 8.0/10
                  </p>
                  <p className="text-sm text-gray-600">
                    <strong>Độ tuổi:</strong> T13
                  </p>
                </div>
              </div>
            </div>

            {/* Cinema Selection */}
            <div className="bg-white box-border caret-transparent p-6 rounded-lg shadow-md mt-6">
              <h2 className="text-lg font-bold box-border caret-transparent mb-4">
                Chọn rạp
              </h2>
              <select className="w-full p-3 border border-gray-300 rounded-lg">
                <option>Galaxy Nguyễn Du</option>
                <option>Galaxy Sala</option>
                <option>Galaxy Tân Bình</option>
                <option>Galaxy Kinh Dương Vương</option>
              </select>
            </div>

            {/* Date Selection */}
            <div className="bg-white box-border caret-transparent p-6 rounded-lg shadow-md mt-6">
              <h2 className="text-lg font-bold box-border caret-transparent mb-4">
                Chọn ngày
              </h2>
              <div className="flex gap-2 overflow-x-auto">
                {["T2, 20/01", "T3, 21/01", "T4, 22/01", "T5, 23/01", "T6, 24/01"].map((date, index) => (
                  <button
                    key={index}
                    className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-orange-500 hover:text-white hover:border-orange-500 whitespace-nowrap"
                  >
                    {date}
                  </button>
                ))}
              </div>
            </div>

            {/* Showtime Selection */}
            <div className="bg-white box-border caret-transparent p-6 rounded-lg shadow-md mt-6">
              <h2 className="text-lg font-bold box-border caret-transparent mb-4">
                Chọn suất chiếu
              </h2>
              <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
                {["10:00", "12:30", "15:00", "17:30", "20:00", "22:30"].map((time, index) => (
                  <button
                    key={index}
                    className="px-4 py-3 border border-gray-300 rounded-lg hover:bg-orange-500 hover:text-white hover:border-orange-500"
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Booking Summary */}
          <div className="box-border caret-transparent">
            <div className="bg-white box-border caret-transparent p-6 rounded-lg shadow-md sticky top-4">
              <h2 className="text-lg font-bold box-border caret-transparent mb-4">
                Thông tin đặt vé
              </h2>
              <div className="border-b pb-4 mb-4">
                <p className="text-sm mb-2">
                  <strong>Phim:</strong> Gangster Về Làng
                </p>
                <p className="text-sm mb-2">
                  <strong>Rạp:</strong> Galaxy Nguyễn Du
                </p>
                <p className="text-sm mb-2">
                  <strong>Ngày:</strong> T2, 20/01/2025
                </p>
                <p className="text-sm mb-2">
                  <strong>Suất:</strong> 20:00
                </p>
                <p className="text-sm mb-2">
                  <strong>Ghế:</strong> A1, A2
                </p>
              </div>
              <div className="border-b pb-4 mb-4">
                <div className="flex justify-between mb-2">
                  <span>Giá vé (x2)</span>
                  <span>180.000đ</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span>Combo</span>
                  <span>0đ</span>
                </div>
              </div>
              <div className="flex justify-between font-bold text-lg mb-4">
                <span>Tổng cộng</span>
                <span className="text-orange-500">180.000đ</span>
              </div>
              <button 
                onClick={() => window.location.href = `/booking/${movieSlug}`}
                className="w-full bg-orange-500 text-white py-3 rounded-lg hover:bg-orange-600 font-bold"
              >
                Chọn ghế
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
