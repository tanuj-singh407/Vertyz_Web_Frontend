import { LoaderPinwheelIcon } from "lucide-react";
import vertyzLoader from "../../assets/Loader/vertyzLoader.gif"

export default function VideoPlayer({ videoUrl, onVideoEnd }) {

  // if (!videoUrl) {
  //   return (
  //     <div className="w-[80%] h-[90vh] bg-gray-900 flex flex-col items-center justify-center rounded-lg m-auto">
  //       <span className="text-gray-400"><LoaderPinwheelIcon className="animate-spin" /></span>
  //       <span className="text-gray-400 my-3">Loading...</span>

  //     </div>
  //   );
  // }

  if (!videoUrl) {
    return (
      <div className="relative flex flex-col justify-center items-center">
        <img
          src={vertyzLoader}
          alt="Loading..."
          className="w-72 mt-30"
        />
        <span className="absolute bottom-40">Please Wait....</span>
      </div>
    );
  }

  return (
    <div className="w-[80%] h-[90vh] bg-black rounded-lg overflow-hidden m-auto">
      <video
        src={videoUrl}
        controls
        autoPlay
        onEnded={onVideoEnd}
        className="w-full h-full object-contain"
      />
    </div>
  );
}