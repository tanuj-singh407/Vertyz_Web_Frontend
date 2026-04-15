import EpisodeDetails from "../components/episode_components/EpisodeDetails";
import EpisodeTabs from "../components/episode_components/EpisodeTabs";
import EpisodeGrid from "../components/episode_components/EpisodeGrid";
import VideoPlayer from "../components/episode_components/VideoPlayer";
import NavBar from '../components/NavBar'
import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/ApiClient";
import { AuthContext } from "../context/AuthContext";
import axios from "axios";
import LoginModal from "../components/login_component/LoginModal";


export default function EpisodePage() {

    const { movieId, episodeId } = useParams()

    const [videoData, setVideoData] = useState({
        title: "", description: "Enjoy the Short", episodeNo: "Trailer", tags: ["Strong-Willed", "Business", "Enemies to Lovers", "First Love"],
    })
    const [selectedVideo, setSelectedVideo] = useState(null);
    const [episodes, setEpisodes] = useState([]);
    const [activeRange, setActiveRange] = useState(0); // page index
    const [currentEpisodeIndex, setCurrentEpisodeIndex] = useState(0);

    const { tokenPresent, isAuthReady, openLoginModel, setOpenLoginModel } = useContext(AuthContext)


    const fetchEpisodeDetail = async () => {
        try {
            let res;
            if (tokenPresent) {
                res = await api.get(`${import.meta.env.VITE_API_URL}/getMovieData/${movieId}`);
            } else {
                res = await axios.get(`${import.meta.env.VITE_API_URL}/guest/getGuestMovieData/${movieId}`);
            }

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
            if (nextEp.low === "token not present") return;

            setSelectedVideo(nextEp.low);
            setVideoData(prev => ({ ...prev, episodeNo: nextIndex }));
        }

        setCurrentEpisodeIndex(nextIndex);
    };

    useEffect(() => {
        if (!isAuthReady) {
            console.log("object")
            return
        }
        fetchEpisodeDetail()
    }, [tokenPresent, isAuthReady])


    const filteredEpisodes = episodes.filter((ep, index) => {
        // 🚫 Skip ads
        if (ep.type !== "Promotional Ads") return ep;
    })

    useEffect(() => {
        if (!episodes.length) return;

        let index = 0;

        if (episodeId) {
            const foundIndex = filteredEpisodes.findIndex((ep) => { return ep._id == episodeId });

            if (foundIndex !== -1) {
                index = foundIndex;
            }
        }
        console.log(filteredEpisodes[2], index, "epidose")
        const ep = filteredEpisodes[index];

        if (!ep) return;

        if (index === 0) {
            setSelectedVideo(ep.trailerUrl);
            setVideoData(prev => ({ ...prev, episodeNo: "Trailer" }));
        } else {
            if (ep.low === "Not Purchased" || ep.low === "token not present") return;
            setSelectedVideo(ep.low);
            setVideoData(prev => ({ ...prev, episodeNo: index }));
        }

        setCurrentEpisodeIndex(index);

    }, [episodes, episodeId]);

    return (
        <div className="h-screen ">
            <header className="h-[6%] bg-black ">
                <NavBar setOpenLoginModel={setOpenLoginModel} />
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
                            activeRange={activeRange}
                            setActiveRange={setActiveRange}
                        />
                        <EpisodeGrid
                            setOpenLoginModel={setOpenLoginModel}
                            filteredEpisodes={filteredEpisodes}
                            activeRange={activeRange}
                            setSelectedVideo={setSelectedVideo}
                            setVideoData={setVideoData}
                            currentEpisodeIndex={currentEpisodeIndex}
                            setCurrentEpisodeIndex={setCurrentEpisodeIndex}
                        />
                    </>
                    {/* // } */}

                    {openLoginModel &&
                        <LoginModal
                            isOpen={openLoginModel}
                            onClose={() => setOpenLoginModel(false)}
                        />}

                </div>
            </div>

        </div >
    );
}