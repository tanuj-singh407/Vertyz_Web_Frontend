import EpisodeDetails from "../components/episode_components/EpisodeDetails";
import EpisodeTabs from "../components/episode_components/EpisodeTabs";
import EpisodeGrid from "../components/episode_components/EpisodeGrid";
import VideoPlayer from "../components/episode_components/VideoPlayer";
import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import api from "../api/ApiClient";
import { Loader2, Loader2Icon } from "lucide-react";


export default function EpisodePage() {

    const [videoData, setVideoData] = useState({
        title: "", description: "Enjoy the Short", episodeNo: "Trailer", tags: ["Strong-Willed", "Business", "Enemies to Lovers", "First Love"],
    })
    const [selectedVideo, setSelectedVideo] = useState(null);
    const [episodes, setEpisodes] = useState([]);
    const [activeRange, setActiveRange] = useState(0); // page index

    const { id } = useParams()

    const fetchEpisodeDetail = async () => {
        try {
            const res = await api.get(`${import.meta.env.VITE_API_URL}/getMovieData/${id}`);

            const data = res.data;
            setEpisodes(data.shortsData || []);
            setVideoData((prev) => ({ ...prev, title: data.movieName }))

            // ✅ Trailer from FIRST item
            if (data.shortsData?.length > 0) {
                setSelectedVideo(data.shortsData[0].trailerUrl);
            }

        } catch (error) {
            console.log(error.response, "errorr");
        }
    };

    useEffect(() => {
        fetchEpisodeDetail()
    }, [])

    const pageSize = 50;

    const totalEpisodes = episodes.length;

    const totalPages = Math.ceil(episodes.length / pageSize);

    const paginatedEpisodes = episodes.slice(
        activeRange * pageSize,
        (activeRange + 1) * pageSize
    );

    const filteredEpisodes = episodes.filter((ep, index) => {
        // 🚫 Skip ads
        if (ep.type !== "Promotional Ads") return ep;
    })

    return (
        <div className="bg-black text-white min-h-screen flex flex-col lg:flex-row">
            {/* Left: Video */}
            <div className="w-full lg:w-[65%] p-4">
                <VideoPlayer videoUrl={selectedVideo} />
            </div>

            {/* Right: Details */}
            <div className="w-full lg:w-[35%] p-6 overflow-y-auto border-l border-gray-800">
                <EpisodeDetails data={videoData} />
                {/* {filteredEpisodes ? <Loader2 className="animate-spin " /> : */}
                    <>
                        <EpisodeTabs
                            totalEpisodes={filteredEpisodes}
                            totalPages={totalPages}
                            activeRange={activeRange}
                            setActiveRange={setActiveRange}
                        />
                        <EpisodeGrid
                            // episodes={paginatedEpisodes}
                            filteredEpisodes={filteredEpisodes}
                            activeRange={activeRange}
                            setSelectedVideo={setSelectedVideo}
                            setVideoData={setVideoData}
                        />
                    </>
                {/* // } */}


            </div>
        </div>
    );
}