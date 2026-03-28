import { Search, Download, History, User, LogIn, Menu, X } from "lucide-react";
import VertyzLogo from "../assets/vertyz_main_logo.png";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import ToolTip from "./ui/ToolTip";
import LoginModal from "./login_component/LoginModal";

const NavBar = ({ setOpenLoginModel }) => {
    const navigate = useNavigate();
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    const tokenPresent = localStorage.getItem("token")

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleClick = (e) => {

        if (e.target.innerText === "Home") {
            navigate("/");
        }
        else if (e.target.closest("[data-type]")?.dataset.type == "login") {
            setOpenLoginModel(true)
        }
        else if (e.target.closest("[data-type]")?.dataset.type == "user") {
            console.log(e.target.closest("[data-type]")?.dataset.type, "user clicked")
        }
        setMenuOpen(false);
    };

    return (
        <>
            <div
                className={`w-[96%] fixed top-0 left-1/2 -translate-x-1/2 z-50 text-white 
                px-4 md:px-8 lg:px-12 py-3
                flex items-center justify-between shadow-lg transition-all duration-300 rounded-4xl
                ${scrolled ? "bg-black/60 backdrop-blur-md" : "bg-black/30"}`}
            >

                {/* Left Section */}
                <div className="flex items-center gap-6 md:gap-10">

                    <img
                        src={VertyzLogo}
                        alt="logo"
                        className="h-8 lg:h-9 cursor-pointer hover:scale-110 transition duration-300"
                        onClick={() => navigate("/")}
                    />

                    {/* Desktop Menu */}
                    <div className="hidden lg:flex gap-6 lg:gap-8 font-semibold text-sm lg:text-md">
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
                <div className="hidden lg:flex items-center gap-6 lg:gap-8 text-sm font-medium">

                    <div className="flex items-center gap-2 cursor-pointer hover:text-red-500 transition">
                        <Search size={18} />
                        <span>Search</span>
                    </div>

                    <div className="flex items-center gap-2 cursor-pointer hover:text-red-500 transition">
                        <Download size={18} />
                        <span>Download</span>
                    </div>

                    <div className="flex items-center gap-2 cursor-pointer hover:text-red-500 transition">
                        <History size={18} />
                        <span>History</span>
                    </div>

                    <div className="bg-linear-to-r from-red-500 to-pink-500 p-2 rounded-full cursor-pointer hover:scale-110 transition shadow-md"
                        onClick={handleClick}>
                        {tokenPresent ? <User size={18} data-type="user" /> :
                            <ToolTip text={"Click to LogIn"}>
                                <LogIn size={18} data-type="login" />
                            </ToolTip>
                        }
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