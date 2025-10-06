import { useEffect, useRef, useState } from "react";
import videobg from "@/assets/img/video-bg.mp4";

const Frammer = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [time, setTime] = useState(0);
  const [showFlag, setShowFlag] = useState(false);

  // Track video time live
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const updateTime = () => {
      setTime(video.currentTime);

      // If video restarted (time resets to 0), reset flag
      if (video.currentTime < 1) {
        setShowFlag(false);
      }
    };

    video.addEventListener("timeupdate", updateTime);

    return () => {
      video.removeEventListener("timeupdate", updateTime);
    };
  }, []);

  const handleClick = () => {
    if (time >= 18 && time <= 28) {
      setShowFlag(true);
    }
  };

  return (
    <div className="relative top-0 left-0 h-full w-full overflow-hidden">
      {/* Video Background */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        className="top-0 left-0 w-full object-cover -z-10"
      >
        <source src={videobg} type="video/mp4" />
      </video>

      {/* Clickable div only active 18s - 28s */}
      <div
        onClick={handleClick}
        className={`absolute w-[55%] h-1/2 my-auto mx-auto inset-0 flex items-center justify-center 
          ${
            time >= 18 && time <= 28
              ? "cursor-pointer"
              : "pointer-events-none"
          }`}
      >
        {time >= 18 && time <= 28 && (
          <p className="text-white text-xl font-semibold"></p>
        )}
      </div>

      {/* Flag on left side */}
      {showFlag && (
        <div className="absolute top-6/7 left-6 -translate-y-1/2 p-3 bg-white rounded-xl shadow-xl">
          <span role="img" aria-label="flag" className="text-5xl">
            🚩
          </span>
        </div>
      )}
    </div>
  );
};

export default Frammer;
