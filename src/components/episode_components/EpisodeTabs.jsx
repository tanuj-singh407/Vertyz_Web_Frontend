
export default function EpisodeTabs({ totalEpisodes, totalPages, activeRange, setActiveRange }) {

  const pageSize = 40; // ✅ SAME as EpisodePage


  return (
    <div className="mt-6 border-t border-gray-800 pt-4">
      <div className="flex gap-4 text-sm flex-wrap">
        {/* {Array.from({ length: totalPages }).map((_, index) => {
          const start = index * pageSize;
          const end = Math.min(start + pageSize - 1, totalEpisodes - 1);

          return (
            <button
              key={index}
              onClick={() => setActiveRange(index)}
              className={`pb-1 ${activeRange === index
                ? "text-red-500 border-b-2 border-red-500"
                : "text-gray-400"
                }`}
            >
               ✅ user-friendly numbering 
              {start} - {end} 
            </button>
          );
        })} */}
        <button
          className={`pb-1 text-red-500 border-b-2 border-red-500`}
        >
          0 - {totalEpisodes.length - 1}

        </button>


      </div>
    </div>
  );
}