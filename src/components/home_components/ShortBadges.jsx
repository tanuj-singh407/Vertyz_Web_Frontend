import { Eye } from "lucide-react";

export const ViewsBadge = ({ views }) => {
    return (
        <div className="absolute top-3 right-3 bg-black/50 backdrop-blur-md px-2 py-1 rounded-full flex items-center gap-1 text-xs text-white border border-white/20">
            <Eye className="w-3 h-3" />
            <span>{views}</span>
        </div>
    );
};


export const NewBadge = () => {
    return (
        <div className="absolute top-3 left-3 bg-linear-to-r from-yellow-400 via-amber-400 to-yellow-500 px-2 py-1 rounded-full text-[10px] font-bold text-black shadow-md tracking-wide border border-yellow-200/50">
            NEW
        </div>
    );
};
