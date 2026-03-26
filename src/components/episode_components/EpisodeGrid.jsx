export default function EpisodeGrid() {
  const episodes = Array.from({ length: 35 }, (_, i) => i + 1);

  return (
    <div className="grid grid-cols-5 gap-3 mt-4">
      {episodes.map((ep) => (
        <button
          key={ep}
          className={`p-3 rounded-md text-sm ${
            ep === 4
              ? "bg-red-600"
              : "bg-gray-800 hover:bg-gray-700"
          }`}
        >
          {ep}
        </button>
      ))}
    </div>
  );
}