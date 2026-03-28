import { Loader, Loader2Icon, LoaderPinwheel, LoaderPinwheelIcon } from "lucide-react";

export default function VideoPlayer({ videoUrl }) {

  if (!videoUrl) {
    return (
      <div className="w-[80%] h-[95vh] bg-gray-900 flex flex-col items-center justify-center rounded-lg m-auto">
        <span className="text-gray-400"><LoaderPinwheelIcon className="animate-spin" /></span>
        <span className="text-gray-400 my-3">Loading...</span>

      </div>
    );
  }

  return (
    <div className="w-[80%] h-[95vh] bg-black rounded-lg overflow-hidden m-auto">
      <video
        src={videoUrl}
        controls
        autoPlay
        className="w-full h-full object-contain"
      />
    </div>
  );
}