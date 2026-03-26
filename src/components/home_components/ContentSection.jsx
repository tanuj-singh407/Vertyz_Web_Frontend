import React, { useRef, useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ContentCard from "./ContentCard";

const ContentSection = ({ heading, data, showViews, newBadgeShow }) => {
    const scrollRef = useRef();
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(true);

    // Check scroll positions
    const checkScroll = () => {
        const el = scrollRef.current;
        if (!el) return;
        setCanScrollLeft(el.scrollLeft > 0);
        setCanScrollRight(el.scrollLeft + el.offsetWidth < el.scrollWidth - 1);
    };

    useEffect(() => {
        checkScroll();
        const el = scrollRef.current;
        if (!el) return;
        el.addEventListener("scroll", checkScroll);
        window.addEventListener("resize", checkScroll);
        return () => {
            el.removeEventListener("scroll", checkScroll);
            window.removeEventListener("resize", checkScroll);
        };
    }, [data]);

    const scroll = (direction) => {
        const scrollAmount = 320;
        if (!scrollRef.current) return;

        scrollRef.current.scrollBy({
            left: direction === "left" ? -scrollAmount : scrollAmount,
            behavior: "smooth",
        });
    };

    return (
        <div className="mb-8 relative group/section">

            {/* Header */}
            <div className="flex justify-between items-center mb-3 px-1">
                <h2 className="text-white text-xl font-bold">{heading}</h2>
                <button className="text-gray-300 text-sm hover:text-white">
                    View all →
                </button>
            </div>

            {/* LEFT ARROW */}
            {canScrollLeft && (
                <button
                    onClick={() => scroll("left")}
                    className="absolute left-0 top-[55%] -translate-y-1/2 z-20 
                    opacity-0 group-hover/section:opacity-100 transition duration-300
                    bg-white/10 backdrop-blur-md border border-white/20
                    hover:bg-white/20 p-3 rounded-full shadow-lg hover:scale-110 active:scale-95"
                >
                    <ChevronLeft className="text-white w-5 h-5" />
                </button>
            )}

            {/* RIGHT ARROW */}
            {canScrollRight && (
                <button
                    onClick={() => scroll("right")}
                    className="absolute right-0 top-[55%] -translate-y-1/2 z-20 
                    opacity-0 group-hover/section:opacity-100 transition duration-300
                    bg-white/10 backdrop-blur-md border border-white/20
                    hover:bg-white/20 p-3 rounded-full shadow-lg hover:scale-110 active:scale-95"
                >
                    <ChevronRight className="text-white w-5 h-5" />
                </button>
            )}

            {/* EDGE GRADIENTS */}
            <div className="absolute left-0 top-0 bottom-0 w-12 bg-linear-to-r z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-12 bg-linear-to-l z-10 pointer-events-none" />

            {/* Scroll Container */}
            <div
                ref={scrollRef}
                className="flex gap-4 overflow-x-auto scroll-smooth scrollbar-hide px-1"
            >
                {data.map((item, index) => (
                    <ContentCard
                        key={index}
                        itemId={item._id}
                        image={item.fileLocation}
                        title={item.name}
                        episodeCount={item.totalShorts}
                        totalViews={showViews ? item.totalViews : null}
                        isNew={newBadgeShow}
                    />
                ))}
            </div>

        </div>
    );
};

export default ContentSection;