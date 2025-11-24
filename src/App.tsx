import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Header } from "./sections/Header";
import { Main } from "./sections/Main";
import { BookingPage } from "./pages/BookingPage";
import { SeatSelectionPage } from "./pages/SeatSelectionPage";
import { NowShowingPage } from "./pages/NowShowingPage";
import { LoadingModal } from "./components/LoadingModal";
import { Footer } from "./sections/Footer";


export const App = () => {
  return (
    <Router>
      <body className="text-neutral-600 text-base not-italic normal-nums font-normal accent-auto box-border caret-transparent block tracking-[normal] leading-6 list-outside list-disc overflow-x-hidden overflow-y-auto pointer-events-auto text-start indent-[0px] normal-case visible border-separate font-nunito_sans">
        <div className="box-border caret-transparent h-full overflow-x-hidden overflow-y-auto w-screen">
          <Header />
          <Routes>
            <Route path="/" element={<Main />} />
            <Route path="/dat-ve/:movieSlug" element={<BookingPage />} />
            <Route path="/booking/:movieSlug" element={<SeatSelectionPage />} />
            <Route path="/phim-dang-chieu" element={<NowShowingPage />} />
          </Routes>
          <Footer />
          <LoadingModal />
        </div>
        <div className="box-border caret-transparent"></div>
      </body>
    </Router>
  );
};
