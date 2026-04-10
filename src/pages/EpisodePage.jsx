import EpisodeDetails from "../components/episode_components/EpisodeDetails";
import EpisodeTabs from "../components/episode_components/EpisodeTabs";
import EpisodeGrid from "../components/episode_components/EpisodeGrid";
import VideoPlayer from "../components/episode_components/VideoPlayer";
import NavBar from '../components/NavBar'
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/ApiClient";


export default function EpisodePage() {

    const [videoData, setVideoData] = useState({
        title: "", description: "Enjoy the Short", episodeNo: "Trailer", tags: ["Strong-Willed", "Business", "Enemies to Lovers", "First Love"],
    })
    const [selectedVideo, setSelectedVideo] = useState(null);
    const [episodes, setEpisodes] = useState([]);
    const [activeRange, setActiveRange] = useState(0); // page index

    const [currentEpisodeIndex, setCurrentEpisodeIndex] = useState(0);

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

    const handleNextEpisode = () => {
        const nextIndex = currentEpisodeIndex + 1;

        if (nextIndex >= filteredEpisodes.length) return; // stop at end

        const nextEp = filteredEpisodes[nextIndex];

        if (nextIndex === 0) {
            setSelectedVideo(nextEp.trailerUrl);
            setVideoData(prev => ({ ...prev, episodeNo: "Trailer" }));
        } else {
            if (nextEp.low === "Not Purchased") return;

            setSelectedVideo(nextEp.low);
            setVideoData(prev => ({ ...prev, episodeNo: nextIndex }));
        }

        setCurrentEpisodeIndex(nextIndex);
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
        <div className="h-screen ">
            <header className="h-[6%] bg-black ">
                <NavBar />
            </header>

            <div className="bg-black text-white min-h-[94%] flex flex-col lg:flex-row ">


                {/* Left: Video */}
                <div className="w-full lg:w-[65%] p-4">
                    <VideoPlayer videoUrl={selectedVideo} onVideoEnd={() => handleNextEpisode()} />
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
                            currentEpisodeIndex={currentEpisodeIndex}
                            setCurrentEpisodeIndex={setCurrentEpisodeIndex}
                        />
                    </>
                    {/* // } */}


                </div>
            </div>

        </div >
    );
}