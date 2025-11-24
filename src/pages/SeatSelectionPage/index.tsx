import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";

export const SeatSelectionPage = () => {
  const { movieSlug } = useParams();
  const navigate = useNavigate();
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);

  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];
  const seatsPerRow = 16;
  const occupiedSeats = ['A5', 'A6', 'B7', 'C8', 'D5', 'D6', 'E9', 'F10'];

  const handleSeatClick = (seat: string) => {
    if (occupiedSeats.includes(seat)) return;
    
    if (selectedSeats.includes(seat)) {
      setSelectedSeats(selectedSeats.filter(s => s !== seat));
    } else {
      setSelectedSeats([...selectedSeats, seat]);
    }
  };

  const getSeatClass = (seat: string) => {
    if (occupiedSeats.includes(seat)) {
      return "bg-gray-400 cursor-not-allowed";
    }
    if (selectedSeats.includes(seat)) {
      return "bg-orange-500 text-white";
    }
    return "bg-white border-2 border-gray-300 hover:border-orange-500 cursor-pointer";
  };

  const totalPrice = selectedSeats.length * 90000;

  return (
    <div className="box-border caret-transparent min-h-screen bg-gray-50">
      <div className="box-border caret-transparent max-w-none mx-auto px-4 py-8 md:max-w-[1200px] md:py-12">
        <div className="box-border caret-transparent mb-8">
          <span className="box-border caret-transparent border-sky-700 mr-2 border-l-4 border-solid"></span>
          <h1 className="text-xl font-medium box-border caret-transparent inline-block leading-[30px] uppercase mb-0 md:mb-4">
            Chọn ghế ngồi
          </h1>
        </div>

        <div className="box-border caret-transparent gap-x-6 grid grid-cols-1 gap-y-6 md:grid-cols-[2fr_1fr]">
          {/* Seat Selection Area */}
          <div className="box-border caret-transparent">
            <div className="bg-white box-border caret-transparent p-6 rounded-lg shadow-md">
              {/* Movie Info */}
              <div className="mb-6 pb-6 border-b">
                <h2 className="text-lg font-bold mb-2">Truy Tìm Long Diên Hương</h2>
                <div className="flex gap-4 text-sm text-gray-600">
                  <span>Galaxy Nguyễn Du</span>
                  <span>•</span>
                  <span>Phòng chiếu 3</span>
                  <span>•</span>
                  <span>20:00 - T2, 20/01/2025</span>
                </div>
              </div>

              {/* Screen */}
              <div className="mb-8">
                <div className="bg-gradient-to-b from-gray-300 to-gray-100 text-center py-3 rounded-t-3xl mb-8 shadow-lg">
                  <span className="text-gray-700 font-semibold">MÀN HÌNH</span>
                </div>

                {/* Seat Map */}
                <div className="flex flex-col items-center gap-2">
                  {rows.map((row) => (
                    <div key={row} className="flex items-center gap-2">
                      <span className="w-8 text-center font-bold text-gray-600">{row}</span>
                      <div className="flex gap-2">
                        {Array.from({ length: seatsPerRow }).map((_, index) => {
                          const seatNumber = index + 1;
                          const seatId = `${row}${seatNumber}`;
                          
                          return (
                            <button
                              key={seatId}
                              onClick={() => handleSeatClick(seatId)}
                              className={`w-8 h-8 rounded text-xs font-semibold transition-all ${getSeatClass(seatId)}`}
                              disabled={occupiedSeats.includes(seatId)}
                            >
                              {seatNumber}
                            </button>
                          );
                        })}
                      </div>
                      <span className="w-8 text-center font-bold text-gray-600">{row}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Legend */}
              <div className="flex justify-center gap-8 mt-8 pt-6 border-t">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-white border-2 border-gray-300 rounded"></div>
                  <span className="text-sm">Ghế trống</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-orange-500 rounded"></div>
                  <span className="text-sm">Ghế đang chọn</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-gray-400 rounded"></div>
                  <span className="text-sm">Ghế đã bán</span>
                </div>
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
                  <strong>Phim:</strong> Truy Tìm Long Diên Hương
                </p>
                <p className="text-sm mb-2">
                  <strong>Rạp:</strong> Galaxy Nguyễn Du
                </p>
                <p className="text-sm mb-2">
                  <strong>Phòng chiếu:</strong> Phòng 3
                </p>
                <p className="text-sm mb-2">
                  <strong>Ngày:</strong> T2, 20/01/2025
                </p>
                <p className="text-sm mb-2">
                  <strong>Suất:</strong> 20:00
                </p>
                <p className="text-sm mb-2">
                  <strong>Ghế:</strong> {selectedSeats.length > 0 ? selectedSeats.sort().join(', ') : 'Chưa chọn'}
                </p>
              </div>

              <div className="border-b pb-4 mb-4">
                <div className="flex justify-between mb-2">
                  <span>Giá vé (x{selectedSeats.length})</span>
                  <span>{totalPrice.toLocaleString('vi-VN')}đ</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span>Combo</span>
                  <span>0đ</span>
                </div>
              </div>

              <div className="flex justify-between font-bold text-lg mb-4">
                <span>Tổng cộng</span>
                <span className="text-orange-500">{totalPrice.toLocaleString('vi-VN')}đ</span>
              </div>

              <button 
                className={`w-full py-3 rounded-lg font-bold transition-colors ${
                  selectedSeats.length > 0 
                    ? 'bg-orange-500 text-white hover:bg-orange-600' 
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
                disabled={selectedSeats.length === 0}
              >
                Tiếp tục
              </button>

              <button 
                onClick={() => navigate(-1)}
                className="w-full mt-3 py-3 rounded-lg font-bold border-2 border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Quay lại
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
