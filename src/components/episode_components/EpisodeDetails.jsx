import Tag from "./Tag";

export default function EpisodeDetails({ data }) {
  return (
    <div>
      <p className="text-sm text-gray-400 mb-2">
        Home / {data.title} / Episode- {data.episodeNo}
      </p>

      <h1 className="text-xl font-semibold mb-4">Episode:- {data.episodeNo} {data.title}</h1>

      <h2 className="text-blue-400 mb-2">Plot of Episode {data.episodeNo}</h2>
      <p className="text-sm text-gray-300 mb-4">{data.description}</p>

      <div className="flex flex-wrap gap-2">
        {data.tags.map((tag, index) => (
          <Tag key={index} label={tag} />
        ))}
      </div>
    </div>
  );
}