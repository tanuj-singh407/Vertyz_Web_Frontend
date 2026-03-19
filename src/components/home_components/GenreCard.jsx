import React from "react";
import { Play } from "lucide-react";

const GenreCard = ({ image, title }) => {
    return (
        <div className="relative min-w-48 h-64 rounded-2xl overflow-hidden cursor-pointer group shadow-lg hover:shadow-2xl transition duration-300">

            {/* Image */}
            <img
                src={image}
                alt={title}
                className="w-full h-full object-cover transition duration-500 group-hover:brightness-50"
            />

            {/* Top Gradient */}
            <div className="absolute top-0 left-0 right-0 h-24 bg-linear-to-b from-black/80 to-transparent" />

            {/* Title at Top */}
            <div className="absolute top-0 left-0 right-0 p-4 z-10">
                <h3 className="text-white text-lg font-semibold tracking-wide">
                    {title}
                </h3>
            </div>

            {/* Hover Bottom Slide Content */}
            <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-all duration-400 bg-linear-to-t from-black/90 to-transparent">

                <div className="flex items-center gap-2 text-white text-sm">
                    <Play className="w-4 h-4" />
                    <span>Explore</span>
                </div>

                <div className="w-10 h-0.5 bg-red-500 mt-2"></div>
            </div>

        </div>
    );
};

export default GenreCard;