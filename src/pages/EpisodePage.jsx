import EpisodeDetails from "../components/episode_components/EpisodeDetails";
import EpisodeTabs from "../components/episode_components/EpisodeTabs";
import EpisodeGrid from "../components/episode_components/EpisodeGrid";
import VideoPlayer from "../components/episode_components/VideoPlayer";
import { useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

const mockData = {
    title: "Episode 4 - Audrey in Full Bloom Full Movie",
    description:
        "Audrey in Full Bloom Episode 4 showed Audrey's excitement to meet her future mother-in-law...",
    tags: ["Strong-Willed", "Business", "Enemies to Lovers", "First Love"],
};

export default function EpisodePage() {

    const { id } = useParams()

    const fetchEpisodeDetail = async () => {
        console.log(id, "got id")
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/getMovieData/${id}`)
        console.log(res, "apii")
    }

    useEffect(() => {
        fetchEpisodeDetail()
    }, [])

    return (
        <div className="bg-black text-white min-h-screen flex">
            {/* Left: Video */}
            <div className="w-[65%] p-4">
                <VideoPlayer />
            </div>

            {/* Right: Details */}
            <div className="w-[35%] p-6 overflow-y-auto border-l border-gray-800">
                <EpisodeDetails data={mockData} />
                <EpisodeTabs />
                <EpisodeGrid />
            </div>
        </div>
    );
}