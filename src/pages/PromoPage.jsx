import { useContext, useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import { toast } from "react-toastify";
import Footer from "../components/Footer";
import axios from "axios";
import { useParams, useSearchParams } from "react-router-dom";
import NavBar from "../components/NavBar";
import { AuthContext } from "../context/AuthContext";
import LoginModal from "../components/login_component/LoginModal";

const PromoPage = () => {
    const [currentVideo, setCurrentVideo] = useState(null);
    const [started, setStarted] = useState(false);

    const [searchParams] = useSearchParams()
    const movieId = searchParams.get("movieId")
    const epId = searchParams.get("epId")

    const { openLoginModel, setOpenLoginModel } = useContext(AuthContext);
    const videoRef = useRef(null);

    const fetchPromoData = async () => {
        try {
            const response = await axios.get(
                `${import.meta.env.VITE_API_URL}/getPromotionalVideo?movieId=${movieId}`
            );
            setCurrentVideo(response.data.promotionalVideo);
        } catch (error) {
            toast.error("Something went wrong");
        }
    };

    useEffect(() => {
        fetchPromoData();
    }, []);

    const handleNext = () => {
        toast.info("Login to unlock next video 🔒");
        setOpenLoginModel(true);
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-black via-[#0a0a0a] to-black text-white">

            {/* Header */}
            <header className="px-6 py-4 border-b border-gray-800 h-15">
                <NavBar setOpenLoginModel={setOpenLoginModel} />
            </header>

            {/* MAIN SECTION (VIDEO LEFT + CONTENT RIGHT) */}
            <div className="flex flex-col lg:flex-row items-start gap-10 px-6 mt-8 w-full h-[90vh]">

                {/* LEFT - VIDEO (TAKES MORE SPACE) */}
                <div className="w-full lg:w-[65%] flex justify-center h-full">

                    <div className="relative w-full max-w-5xl aspect-video rounded-xl overflow-hidden 
            shadow-[0_0_50px_rgba(139,92,246,0.3)] 
            border border-purple-500/20">

                        <video
                            ref={videoRef}
                            src={currentVideo?.videoUrl}
                            playsInline
                            controls
                            className="w-full h-full object-contain bg-black"
                        />

                        {/* overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                        {/* Watch Button */}
                        {!started && (
                            <div className="absolute inset-0 flex items-center justify-center bg-black/70">
                                <button
                                    onClick={() => {
                                        if (videoRef.current) {
                                            videoRef.current.muted = false;
                                            videoRef.current.play();
                                        }
                                        setStarted(true);
                                    }}
                                    className="flex items-center gap-2 px-6 py-3 
                        bg-linear-to-r from-lime-400 via-purple-500 to-pink-500 rounded-full font-semibold hover:scale-105 transition"
                                >
                                    <Play size={18} />
                                    Watch Now
                                </button>
                            </div>
                        )}

                    </div>
                </div>

                {/* RIGHT - CONTENT (SMALLER BUT CLEAN) */}
                <div className="w-full lg:w-[30%] text-center lg:text-left h-full flex flex-col justify-center mx-2.5">

                    <h1 className="text-3xl md:text-4xl font-bold bg-linear-to-r from-lime-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                        {currentVideo?.name || "REELOD Originals"}
                    </h1>

                    <div className="w-28 h-1 mt-4 mx-auto lg:mx-0 rounded-full bg-linear-to-r from-lime-400 via-purple-500 to-pink-500" />

                    <p className="text-gray-400 mt-6">
                        Watch exclusive premium content in HD quality. First video is free — unlock full access after login.
                    </p>

                    <div className="flex flex-col gap-4 mt-8">

                        <button
                            onClick={handleNext}
                            className="px-6 py-3 rounded-full 
                bg-linear-to-r from-purple-500 to-pink-500 
                hover:scale-105 hover:shadow-[0_0_20px_rgba(236,72,153,0.5)] 
                transition font-semibold"
                        >
                            Next Video
                        </button>

                        <button
                            onClick={() => setOpenLoginModel(true)}
                            className="px-6 py-3 rounded-full border border-purple-500/40 
                hover:border-pink-500/60 transition"
                        >
                            Login to Unlock
                        </button>

                    </div>

                    <p className="text-gray-500 text-sm mt-6">
                        🔥 First video is free. Login to unlock full access 🔓
                    </p>

                </div>
            </div>

            {openLoginModel &&
                <LoginModal
                    isOpen={openLoginModel}
                    onClose={() => setOpenLoginModel(false)}
                />
            }


            {/* <Footer /> */}
        </div>
    );
};

export default PromoPage;