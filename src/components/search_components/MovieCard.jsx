import { Play } from "lucide-react";
import { useNavigate } from "react-router-dom";

const MovieCard = ({ movie }) => {

  const navigate = useNavigate()

  const handlePlay = (movieId) => {
    navigate(`/episode/view-episode/${movieId}`)
  }

  return (
    <div className="flex bg-[#111] rounded-xl overflow-hidden shadow-md hover:shadow-xl transition duration-300 group">

      {/* Poster */}
      <div className="relative">
        <img
          src={movie.fileLocation}
          alt={movie.name}
          className="w-28 md:w-36 h-full object-cover group-hover:scale-110 transition duration-500 "
        />

        {/* Badge (like Popular) */}
        {movie.layoutName?.length > 0 && (
          <span className="absolute top-2 left-2 text-xs bg-red-500 px-2 py-0.5 rounded">
            {movie.layoutName[0]}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col justify-between flex-1 p-4">

        {/* Title */}
        <h2 className="text-lg md:text-xl font-semibold line-clamp-2 group-hover:text-red-400 transition">
          {movie.name}
        </h2>

        {/* Genres */}
        <div className="flex flex-wrap gap-2 mt-2">
          {movie.genreName?.map((genre, i) => (
            <span
              key={i}
              className="text-xs bg-gray-800 px-2 py-0.5 rounded text-gray-300"
            >
              {genre}
            </span>
          ))}
        </div>

        {/* Meta Info */}
        <div className="flex items-center gap-4 text-sm text-gray-400 mt-3">
          <span>🎬 {movie.totalEpisode} eps</span>
          <span>👁 {movie.Views}</span>
          <span>⭐ {movie.Likes}</span>
        </div>

        {/* Button */}
        <div
          onClick={() => { handlePlay(movie._id) }}
          className="flex justify-end mt-4">
          <button className="flex items-center gap-2 bg-gray-200 text-black px-4 py-1.5 rounded-md hover:bg-white transition cursor-pointer">
            <Play size={16} />
            Play
          </button>
        </div>

      </div>
    </div>
  );
};

export default MovieCard;