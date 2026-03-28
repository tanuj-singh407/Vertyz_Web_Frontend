import { useState } from "react";
import { toast } from "react-toastify";

export default function EpisodeGrid({
  filteredEpisodes,
  activeRange,
  setSelectedVideo, setVideoData
}) {

  const pageSize = 39;
  const [currentEpisodePlaying, setCurrentEpisodePlaying] = useState(0)

  return (
    <div className="grid grid-cols-5 gap-3 mt-4 h-125.75 overflow-y-auto hover:overflow-y-scroll scrollbar-hide hover:scrollbar-default">

      {filteredEpisodes.map((ep, index) => {

        const globalIndex = activeRange * pageSize + index;
        // const globalIndex = index;

        // 🎬 Trailer (first item overall)
        if (globalIndex === 0) {
          return (
            <button
              key="trailer"
              onClick={() => {
                setSelectedVideo(ep.trailerUrl)
                setVideoData((prev) => ({ ...prev, episodeNo: "Trailer" }))
                setCurrentEpisodePlaying(index)

              }}
              className="relative p-0 sm:p-3 rounded-md text-xs xl:text-sm bg-blue-600 hover:brightness-150 cursor-pointer"
            >
              Trailer
              {currentEpisodePlaying === globalIndex && (
                <div className="absolute top-1 right-1 flex gap-0.5">
                  <span className="w-0.5 h-3 bg-green-400 animate-bounce"></span>
                  <span className="w-0.5 h-4 bg-green-400 animate-bounce delay-75"></span>
                  <span className="w-0.5 h-2 bg-green-400 animate-bounce delay-150"></span>
                </div>
              )}
            </button>
          );
        }

        // 🎬 Episodes
        const episodeNumber = globalIndex; // 1,2,3...

        return (
          <button
            key={ep._id || index}
            onClick={() => {
              if (ep.low === "Not Purchased") {
                toast.error("Please purchase to watch");
                return;
              }
              setSelectedVideo(ep.low);
              setVideoData((prev) => ({ ...prev, episodeNo: index }))
              setCurrentEpisodePlaying(index)
            }}
            className={`relative p-3 rounded-md text-sm hover:brightness-150 transition duration-200 cursor-pointer ${ep.low === "Not Purchased" ? "bg-red-800" : "bg-gray-800"}`}
          >
            {episodeNumber}
            {currentEpisodePlaying === globalIndex && (
              <div className="absolute top-1 right-1 flex gap-0.5">
                <span className="w-0.5 h-3 bg-green-400 animate-bounce"></span>
                <span className="w-0.5 h-4 bg-green-400 animate-bounce delay-75"></span>
                <span className="w-0.5 h-2 bg-green-400 animate-bounce delay-150"></span>
              </div>
            )}
          </button>
        );
      })}
    </div >
  );
}