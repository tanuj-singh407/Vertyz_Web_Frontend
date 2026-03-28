import React, { useContext, useState } from "react";
import { Play } from "lucide-react";
import { NewBadge, ViewsBadge } from "./ShortBadges";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";

const ContentCard = ({ itemId, image, title, episodeCount, totalViews, isNew }) => {

    const navigate = useNavigate()

    const { openLoginModel, setOpenLoginModel } = useContext(AuthContext)

    const playVideo = (itemId) => {
        if (!localStorage.getItem("token")) {
            setOpenLoginModel(true)
        }
        else {
            navigate(`/episode/view-episode/${itemId}`)
        }
    }
    return (
        <>
            <div
                key={itemId}
                className="relative lg:min-w-55 min-w-45 rounded-2xl overflow-hidden cursor-pointer group shadow-lg hover:shadow-2xl transition duration-300">

                {/* Image */}
                <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition duration-500"
                />

                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/40 to-transparent" />

                {isNew && <NewBadge />}

                {/* Views Badge */}

                {totalViews && <ViewsBadge views={totalViews} />}

                {/* Red Accent Glow (like cinematic effect) */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-[radial-gradient(circle_at_center,rgba(255,0,0,0.2),transparent_70%)]" />

                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300"
                    onClick={() => { playVideo(itemId) }}
                >
                    <div className="bg-white/20 backdrop-blur-md p-3 rounded-full border border-white/30">
                        <Play className="text-white w-6 h-6" />
                    </div>
                </div>

                {/* Bottom Content */}
                <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="text-white text-base font-bold leading-tight line-clamp-2">
                        {title}
                    </h3>

                    {episodeCount && <h3 className="text-amber-300 text-sm leading-tight line-clamp-2">
                        {episodeCount} Eps
                    </h3>}

                    {/* Subtle underline effect */}
                    <div className="w-0 group-hover:w-12 h-0.5 bg-red-500 mt-2 transition-all duration-300"></div>
                </div>

            </div>

        </>
    );
};

export default ContentCard;