import { Facebook, Youtube, Instagram, AlignCenter } from "lucide-react";
import { useNavigate } from "react-router-dom";
import ReeloidQR from "../assets/Footer/Reeloid_QR.png"

const Footer = () => {

    const navigate = useNavigate()
    const handleClick = (e) => {
        if (e.target.innerText == "Privacy Policy") {
            navigate("/privacy-policy")
        }
    }

    return (
        <footer className="bg-black text-gray-300 pt-14 pb-6">
            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">

                {/* ABOUT */}
                <div className="text-center md:text-left">
                    <h3 className="text-white font-semibold mb-4 tracking-wide">ABOUT</h3>
                    <ul className="space-y-2 text-sm">
                        <li className="hover:text-white cursor-pointer" onClick={() => { navigate('/terms-&-condition') }}>Terms of Service</li>
                        <li className="hover:text-white cursor-pointer" onClick={handleClick}>Privacy Policy</li>
                        <li className="hover:text-white cursor-pointer">Contact Us</li>
                    </ul>

                    <p className="text-xs text-gray-500 mt-3">
                        Service Hours: Monday to Sunday, 12am to 8am(ET)
                    </p>
                </div>

                {/* SUPPORT */}
                <div className="text-center md:text-left">
                    <h3 className="text-white font-semibold mb-4 tracking-wide">SUPPORT</h3>
                    <ul className="space-y-2 text-sm">
                        <li className="hover:text-white cursor-pointer">Feedback</li>
                        <li className="hover:text-white cursor-pointer">
                            Media & Public Relations
                        </li>
                    </ul>
                </div>

                {/* COMMUNITY */}
                <div className="text-center md:text-left">
                    <h3 className="text-white font-semibold mb-4 tracking-wide">
                        COMMUNITY
                    </h3>

                    <div className="flex gap-3 md:w-auto md:justify-start w-full justify-center">
                        <div className="w-9 h-9 flex items-center justify-center bg-gray-800 rounded-full hover:bg-gray-700 cursor-pointer">
                            <Facebook size={18} />
                        </div>

                        <div className="w-9 h-9 flex items-center justify-center bg-gray-800 rounded-full hover:bg-gray-700 cursor-pointer">
                            <Youtube size={18} />
                        </div>

                        <div className="w-9 h-9 flex items-center justify-center bg-gray-800 rounded-full hover:bg-gray-700 cursor-pointer">
                            <Instagram size={18} />
                        </div>
                    </div>

                </div>

                {/* DOWNLOAD */}
                <div className="text-center mx-auto md:text-left md:mx-0 ">
                    <h3 className="text-white font-semibold mb-4 tracking-wide">
                        Download
                    </h3>

                    <div className="bg-white p-2 rounded-md w-28">
                        <img src={ReeloidQR} alt="QR Code" className="w-full" />
                    </div>
                </div>

            </div>

            {/* Bottom */}
            <div className="text-center text-gray-500 text-sm mt-12">
                All rights reserved. 2026 Crazy Maple Studio Inc.©
            </div>
        </footer>
    );
};

export default Footer;