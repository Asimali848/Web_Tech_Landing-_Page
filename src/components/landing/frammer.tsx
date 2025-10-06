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
      <video ref={videoRef} autoPlay loop muted playsInline className="-z-10 top-0 left-0 w-full object-cover">
        <source src={videobg} type="video/mp4" />
      </video>

      {/* Clickable div only active 18s - 28s */}
      <div
        onClick={handleClick}
        className={`absolute inset-0 mx-auto my-auto flex h-1/2 w-[55%] items-center justify-center ${
          time >= 18 && time <= 28 ? "cursor-pointer" : "pointer-events-none"
        }`}
      >
        {time >= 18 && time <= 28 && <p className="font-semibold text-white text-xl"></p>}
      </div>

      {/* Flag on left side */}
      {showFlag && (
        <div className="-translate-y-1/2 absolute top-6/7 left-6 rounded-xl bg-white p-3 shadow-xl">
          <span role="img" aria-label="flag" className="text-5xl">
            🚩
          </span>
        </div>
      )}
    </div>
  );
};

export default Frammer;
