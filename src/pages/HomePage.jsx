import NavBar from '../components/NavBar'
import Footer from '../components/Footer'
import ContentSection from "../components/home_components/ContentSection";
import axios from "axios";
import { useContext, useEffect, useState } from "react";
import GenreSection from "../components/home_components/GenreSection";
import LoginModal from "../components/login_component/LoginModal";
import { AuthContext } from "../context/AuthContext";
import { Play } from "lucide-react";
import { useNavigate } from "react-router-dom";
import api from '../api/ApiClient';
import { toast } from 'react-toastify';

const HomePage = () => {
    const navigate = useNavigate()

    const [apiData, setApiData] = useState({ heading: "Ranking 🔥", items: [] })
    const [sliders, setSliders] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [genreData, setGenreData] = useState({ heading: "Genre 🎭", items: [] })
    const [layouts, setLayouts] = useState([])

    const { openLoginModel, setOpenLoginModel, tokenPresent, isAuthReady } = useContext(AuthContext)

    const token = tokenPresent

    const fetchHomePageData = async () => {
        try {
            let response;
            if (token) {
                response = await api.get(`${import.meta.env.VITE_API_URL}/user/trendingMovies`)
            } else {
                response = await axios.get(`${import.meta.env.VITE_API_URL}/guest/guestTrendingMovies`)
            }
            setApiData((prev) => ({ ...prev, items: response.data.movies }))
        } catch (error) {
            console.log(error, "error")
        }
    }

    const fetchSliderImages = async () => {
        try {
            let res;
            if (token) {
                res = await api.get(`${import.meta.env.VITE_API_URL}/getSliders`)
            } else {
                res = await axios.get(`${import.meta.env.VITE_API_URL}/guest/getGuestSliders`)
            }
            setSliders(res.data.sliders); // assuming array
        } catch (error) {
            toast.error("Something went Wrong")
        }
    }

    const fetchGenres = async () => {
        try {
            const res = await axios.get(`${import.meta.env.VITE_API_URL}/user/genreList`)
            setGenreData((prev) => ({ ...prev, items: res.data.genreList })); // assuming array
        } catch (error) {
            toast.error("Something went Wrong")
        }
    }

    const getLayouts = async () => {
        try {
            let res;
            if (token) {
                res = await api.get(`${import.meta.env.VITE_API_URL}/getLayouts `)
            } else {
                res = await axios.get(`${import.meta.env.VITE_API_URL}/guest/getGuestLayouts`)
            }
            setLayouts(res.data.layouts);
        } catch (error) {
            toast.error("Something went Wrong")
        }
    }

    const ViewEpisode = (id) => { navigate(`/view-episode/${id}`) }

    useEffect(() => {
        if (!sliders.length) return;

        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % sliders.length);
        }, 5000); // change every 4 sec

        return () => clearInterval(interval);
    }, [sliders]);


    useEffect(() => {
        if (!isAuthReady) return;
        fetchSliderImages()
        fetchHomePageData()
        fetchGenres()
        getLayouts()
    }, [token, isAuthReady])


    return (
        <>
            <div className="px-8 md:px-20 lg:px-30 bg-black ">

                <NavBar setOpenLoginModel={setOpenLoginModel} />
                <div className="relative h-[70vh] w-full overflow-hidden flex items-center">

                    {sliders.map((item, index) => (
                        <div
                            key={index}
                            className={`absolute inset-0 flex items-center transition-opacity duration-1000
                                            ${index === currentIndex ? "opacity-100 z-10" : "opacity-0 z-0"}`}
                        >

                            {/* LEFT: Content */}
                            <div className="hidden md:flex w-[35%] h-full bg-black/70 backdrop-blur-md text-white p-10 flex-col justify-center gap-5">

                                <h1 className="text-3xl lg:text-4xl font-bold">
                                    {item.schemaName}
                                </h1>

                                <div className="flex flex-wrap gap-2">
                                    {item.genreName?.map((g, i) => (
                                        <span key={i} className="bg-red-500/80 px-3 py-1 rounded-full text-sm">
                                            {g}
                                        </span>
                                    ))}
                                </div>

                                <p className="text-gray-300">
                                    <span className="font-semibold text-white">Layout:</span> {item.layoutName?.[0]}
                                </p>

                                <p className="text-gray-300">
                                    <span className="font-semibold text-white">Parts:</span> {item.parts}
                                </p>

                                <p className="text-gray-400 text-sm">
                                    Type: {item.type}
                                </p>
                                <p className="text-gray-400 text-sm">
                                    <button
                                        onClick={() => { ViewEpisode(item._id) }}
                                        className="flex items-center gap-2 bg-linear-to-r cursor-pointer from-red-500 to-pink-600 text-white font-semibold px-6 py-3 rounded-xl shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-300 ease-in-out">
                                        <Play size={18} className="animate-pulse" />
                                        <span>Watch Now</span>
                                    </button>
                                </p>

                            </div>

                            {/* RIGHT: Image */}
                            <div className="w-full md:w-[65%] h-full">
                                <img
                                    src={item.fileLocation}
                                    className="h-full w-full object-cover rounded-3xl" />
                                {/* Gradients */}
                                <div className="absolute top-0 left-0 w-full h-20 bg-linear-to-b from-black to-transparent"></div>
                                <div className="absolute bottom-0 left-0 w-full h-20 bg-linear-to-t from-black to-transparent"></div>
                                <div className="absolute top-0 left-0 h-full w-20 bg-linear-to-r from-black to-transparent"></div>
                                <div className="absolute top-0 right-0 h-full w-20 bg-linear-to-l from-black to-transparent"></div>
                            </div>

                        </div>
                    ))}

                    {/* MOBILE OVERLAY */}
                    <div className="md:hidden absolute bottom-10 left-5 right-5 text-white z-20">
                        <h1 className="text-2xl font-bold">
                            {sliders[currentIndex]?.schemaName}
                        </h1>
                        <p className="text-gray-300 text-sm">
                            {sliders[currentIndex]?.genreName?.join(", ")}
                        </p>
                    </div>
                </div>

                <div className="bg-black p-4">
                    <GenreSection heading={genreData.heading} data={genreData.items} />
                </div>

                <div className="bg-black p-4">
                    <ContentSection heading={apiData.heading} data={apiData.items} />
                </div>

                {layouts && layouts.map((data, index) => {
                    return <div className="bg-black p-4" key={index}>
                        <ContentSection heading={data.name} data={data.linkedMovies}
                            showViews={data.name == "On Rise"} newBadgeShow={data.name == "New Release"}
                        />
                    </div>
                })}

                {openLoginModel &&
                    <LoginModal
                        isOpen={openLoginModel}
                        onClose={() => setOpenLoginModel(false)}
                    />}
                <Footer />

            </div>
        </>
    )
}

export default HomePage
