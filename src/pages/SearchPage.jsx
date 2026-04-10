import { Play } from "lucide-react";
import NavBar from "../components/NavBar";
import { useEffect, useState } from "react";
import api from "../api/ApiClient";
import MovieCard from "../components/search_components/MovieCard";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import vertyzLoader from "../assets/Loader/vertyzLoader.gif"

const SearchPage = () => {

    const [movies, setMovies] = useState([])
    const [showLoader, setShowLoader] = useState(false)

    const { keyword } = useParams()

    const fetchSearchedData = async () => {
        try {
            setShowLoader(true)
            const response = await api.get(`/user/searchItem?name=${keyword.trim()}`)
            setMovies(response.data.data)
            setShowLoader(false)
        } catch (error) {
            toast.error("Something went wrong.")
            setShowLoader(false)
        }
    }
    
    useEffect(() => {
        fetchSearchedData()
    }, [keyword])

    return (
        <div className="bg-black min-h-screen text-white px-4 md:px-20 py-10">
            <header className="mb-10 bg-black">
                <NavBar searchedWord={keyword} />
            </header>

            {/* Tabs */}
            <div className="flex gap-6 text-lg font-semibold mb-8 border-b border-gray-800 pb-2">
                <span className="text-red-500 border-b-2 border-red-500 pb-1 cursor-pointer">
                    Movies
                </span>
                <span className="text-gray-400 cursor-pointer hover:text-white">Categories</span>
                <span className="text-gray-400 cursor-pointer hover:text-white">Topics</span>
            </div>

            {/* Grid */}

            {showLoader ? <div className="flex flex-col justify-center items-center">
                <img
                    src={vertyzLoader}
                    alt="Loading..."
                    className="w-72"
                />
                <span>Please Wait....</span>
            </div> :
                movies.length != 0 ?
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {movies.map((movie) => (<MovieCard key={movie._id} movie={movie} />))}
                    </div> :
                    <div className="flex flex-col items-center justify-center h-[60vh] text-gray-400">
                        <Play size={50} className="mb-4 opacity-60" />
                        <h2 className="text-xl font-semibold">No videos found</h2>
                        <p className="text-sm mt-2">Try searching something else</p>
                    </div>
            }

        </div >
    );
};

export default SearchPage;