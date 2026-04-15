import { Search, Download, History, User, LogIn, Menu, X } from "lucide-react";
import ReeloidLogo from "../assets/Reeloid_main_logo.png";
import { useNavigate } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import ToolTip from "./ui/ToolTip";
import LoginModal from "./login_component/LoginModal";
import { toast } from "react-toastify";
import { AuthContext } from "../context/AuthContext";

const NavBar = ({ setOpenLoginModel, searchedWord }) => {

    const navigate = useNavigate();

    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [openSearchInput, setOpenSearchInput] = useState(false)
    const [searchQuery, setSearchQuery] = useState('')
    const [openUserMenu, setOpenUserMenu] = useState(false);

    // const tokenPresent = localStorage.getItem("token")

    const { logout, tokenPresent } = useContext(AuthContext)

    useEffect(() => {
        if (searchedWord) {
            setSearchQuery(searchedWord)
            setOpenSearchInput(true)
        }
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Close menu when clicking outside (for User Icon only)
    useEffect(() => {

        const handleOutsideClick = (e) => {
            if (!e.target.closest(".user-menu-container")) {
                setOpenUserMenu(false);
            }
        };

        document.addEventListener("click", handleOutsideClick);
        return () => document.removeEventListener("click", handleOutsideClick);
    }, []);

    const handleClick = (e) => {

        if (e.target.innerText === "Home") {
            navigate("/");
        }
        else if (e.target.closest("[data-type]")?.dataset.type == "login") {
            setOpenLoginModel(true)
        }
        else if (e.target.closest("[data-type]")?.dataset.type == "user") {
            setOpenUserMenu(prev => !prev);
        }
        setMenuOpen(false);
    };

    const handleSearch = () => {
        console.log(tokenPresent)
        if (!searchQuery.trim()) {
            toast.error("Nothing to search yet. Try typing something!");
            return;
        }
        navigate(`/search-page/${searchQuery}`);
    }

    return (
        <>
            <div
                className={`w-[96%] fixed top-0 left-1/2 -translate-x-1/2 z-50 text-white 
                px-4 md:px-8 lg:px-12 py-3
                flex items-center justify-between shadow-lg transition-all duration-300 rounded-4xl
                ${scrolled ? "bg-black/60 backdrop-blur-md" : "bg-black/30"}`}>

                {/* Left Section */}
                <div className="flex items-center gap-7 lg:gap-5 xl:gap-10">

                    <img
                        src={ReeloidLogo}
                        alt="logo"
                        className="h-7 xl:h-9  cursor-pointer hover:scale-110 transition duration-300"
                        onClick={() => navigate("/")}
                    />

                    {/* Desktop Menu */}
                    <div className="hidden lg:flex gap-6 xl:gap-8 font-semibold text-sm xl:text-lg">
                        <span onClick={handleClick} className="cursor-pointer hover:text-red-500 hover:scale-110 transition">
                            Home
                        </span>

                        <span className="cursor-pointer hover:text-red-500 hover:scale-110 transition">
                            Categories
                        </span>

                        <span className="cursor-pointer hover:text-red-500 hover:scale-110 transition">
                            Fandom
                        </span>

                        <span className="cursor-pointer hover:text-red-500 hover:scale-110 transition">
                            Brand
                        </span>
                    </div>
                </div>

                {/* Right Section (Desktop) */}
                <div className="hidden lg:flex items-center gap-6 xl:gap-8 text-sm xl:text-lg font-medium">

                    {openSearchInput ?
                        <div
                            onClick={(e) => e.stopPropagation()}
                            className="relative flex items-center gap-2 transition">
                            <input
                                type="text"
                                placeholder="Search..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className=" text-white border-gray-600 px-3 py-2 outline-none bg-zinc-950 border rounded w-full"
                                onKeyDown={(e) => {
                                    if (e.nativeEvent.key == "Enter") {
                                        handleSearch()
                                    }
                                }}
                            />
                            <X className="absolute right-2 cursor-pointer hover:text-red-500 transition"
                                onClick={() => { setOpenSearchInput(false) }} />
                        </div> : <div
                            onClick={(e) => {
                                e.stopPropagation();
                                setOpenSearchInput(true)
                            }}
                            className="flex items-center gap-2 cursor-pointer hover:text-red-500 transition">
                            <Search size={18} />
                            <span>Search</span>

                        </div>}
                    <div className="flex items-center gap-2 cursor-pointer hover:text-red-500 transition">
                        <Download size={18} />
                        <span>Download</span>
                    </div>

                    <div className="flex items-center gap-2 cursor-pointer hover:text-red-500 transition">
                        <History size={18} />
                        <span>History</span>
                    </div>

                    <div
                        className="relative user-menu-container bg-linear-to-r from-red-500 to-pink-500 p-2 rounded-full cursor-pointer hover:scale-110 transition shadow-md"
                        onClick={handleClick}
                    >
                        {tokenPresent ? (<User size={18} data-type="user" />) :
                            (
                                <ToolTip text={"Click to LogIn"}>
                                    <LogIn size={18} data-type="login" />
                                </ToolTip>
                            )}

                        {/* Dropdown */}
                        {openUserMenu && tokenPresent && (
                            <div className="absolute right-0 mt-3 w-40 bg-zinc-900 border border-gray-700 rounded-xl shadow-lg py-2 text-sm">
                                <div
                                    className="px-4 py-2 hover:bg-red-500 cursor-pointer"
                                    onClick={() => {
                                        logout()
                                        setOpenUserMenu(false);
                                        toast.success("Logged out successfully");
                                        navigate("/")
                                    }}
                                >
                                    Logout
                                </div>
                            </div>
                        )}
                    </div>

                </div>

                {/* Mobile Menu Button */}
                <div className="lg:hidden">
                    {menuOpen ? (
                        <X size={24} onClick={() => setMenuOpen(false)} className="cursor-pointer" />
                    ) : (
                        <Menu size={24} onClick={() => setMenuOpen(true)} className="cursor-pointer" />
                    )}
                </div>

            </div >

            {/* Mobile Dropdown */}
            {
                menuOpen && (
                    <div className="fixed top-10 left-0 w-full bg-black/90 backdrop-blur-md text-white flex flex-col items-center gap-6 py-6 z-40 lg:hidden">

                        <span onClick={handleClick} className="cursor-pointer hover:text-red-500">
                            Home
                        </span>

                        <span className="cursor-pointer hover:text-red-500">
                            Categories
                        </span>

                        <span className="cursor-pointer hover:text-red-500">
                            Fandom
                        </span>

                        <span className="cursor-pointer hover:text-red-500">
                            Brand
                        </span>

                        <div className="flex gap-6 pt-4 border-t border-gray-700">
                            <Search />
                            <Download />
                            <History />
                            {tokenPresent ? <User /> : <LogIn />}
                            {/* <LogIn /> */}
                        </div>
                    </div>
                )
            }
        </>
    );
};

export default NavBar;