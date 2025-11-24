import { useNavigate } from "react-router-dom";

export type MovieCardProps = {
  alt: string;
  imageUrl: string;
  rating: string;
  ageRating?: string;
  title: string;
  iconUrl?: string;
  movieSlug?: string;
};

export const MovieCard = (props: MovieCardProps) => {
  const navigate = useNavigate();

  const handleBuyTicket = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (props.movieSlug) {
      navigate(`/dat-ve/${props.movieSlug}`);
    }
  };

  const handleTrailer = (e: React.MouseEvent) => {
    e.stopPropagation();
    // Handle trailer logic here
    console.log("Play trailer for:", props.title);
  };

  return (
    <div className="relative box-border caret-transparent w-full group">
      <div className="box-border caret-transparent">
        <div className="relative bg-white box-border caret-transparent basis-[300px] overflow-hidden rounded-[10px] border-2 border-solid border-white">
          <img
            alt={props.alt}
            src={props.imageUrl}
            className="text-transparent aspect-[auto_300_/_500] box-border blur-0 max-w-full object-cover w-[300px] transition-transform duration-300 group-hover:scale-105"
          />
          
          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-4 z-10">
            <button
              onClick={handleBuyTicket}
              className="bg-orange-500 text-white px-8 py-3 rounded-lg font-bold flex items-center gap-2 hover:bg-orange-600 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
              </svg>
              Mua vé
            </button>
            <button
              onClick={handleTrailer}
              className="bg-transparent text-white px-8 py-3 rounded-lg font-bold flex items-center gap-2 border-2 border-white hover:bg-white hover:text-black transition-colors"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
              Trailer
            </button>
          </div>
          <div className="box-border caret-transparent before:accent-auto before:bg-black/40 before:box-border before:caret-transparent before:text-neutral-600 before:block before:text-base before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-6 before:list-outside before:list-disc before:pointer-events-auto before:absolute before:right-[-5px] before:text-start before:indent-[0px] before:normal-case before:visible before:px-[44.8px] before:py-3 before:border-separate before:bottom-10 before:font-nunito_sans">
            <p className="absolute box-border caret-transparent right-[5px] bottom-10">
              <span className="box-border caret-transparent">
                <img
                  src={
                    props.iconUrl ||
                    "https://c.animaapp.com/mia11x88YzfQBE/assets/icon-2.svg"
                  }
                  alt="Icon"
                  className="text-yellow-300 text-xs caret-transparent inline-block h-3 leading-[18px] mr-5"
                />
              </span>
              <span className="text-white text-lg font-bold box-border caret-transparent leading-[27px]">
                {props.rating}
              </span>
            </p>
          </div>
          {props.ageRating && (
            <div className="absolute box-border caret-transparent right-1.5 bottom-1.5">
              <span className="text-white text-sm font-bold items-center bg-orange-500 box-border caret-transparent inline-flex h-7 justify-center leading-[21px] text-center w-[38px] rounded-bl rounded-br rounded-tl rounded-tr">
                {props.ageRating}
              </span>
            </div>
          )}
        </div>
      </div>
      <div className="relative text-zinc-800 font-bold box-border caret-transparent leading-[25.6px] text-left capitalize mt-2.5">
        <h3 className="box-border caret-transparent flow-root text-ellipsis overflow-hidden">
          {props.title}
        </h3>
      </div>
    </div>
  );
};
