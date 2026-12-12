import { useState, useRef } from "react";

export default function VideoShowcase() {
  const [isPlaying, setIsPlaying] = useState(false);

  const videoRef = useRef(null);

  const toggleVideo = () => {
    const video = videoRef.current;

    if (!video) return;

    if (video.paused) {
      video.play();
    } else {
      video.pause();
    }
  };

  return (
    <div className="group relative w-full max-w-4xl mx-auto overflow-hidden rounded-2xl bg-zinc-900 shadow-2xl">

      {/* VIDEO */}
      <video
        ref={videoRef}
        src="/videos/project-demo.mp4"
        className="w-full aspect-video object-cover transition-transform duration-700 group-hover:scale-105"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        playsInline
      />

      {/* DARK OVERLAY */}
      <div className="pointer-events-none absolute inset-0 bg-black/30 transition-all duration-500 group-hover:bg-black/10" />

      {/* PLAY BUTTON */}
      <button
        type="button"
        onClick={toggleVideo}
        aria-label={isPlaying ? "Pause video" : "Play video"}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                   flex h-20 w-20 items-center justify-center
                   rounded-full border border-green-400
                   bg-black/60 text-green-400
                   backdrop-blur-md
                   transition-all duration-300
                   hover:scale-110 hover:bg-green-400 hover:text-black"
      >
        {isPlaying ? "Ⅱ" : "▶"}
      </button>

      {/* PROJECT INFORMATION */}
      <div className="pointer-events-none absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/90 to-transparent p-6">

        <h3 className="text-2xl font-bold text-white">
          Industrial Automation Project
        </h3>

        <p className="mt-2 text-sm text-gray-300">
          PLC · Robotics · Industrial Communication
        </p>

      </div>
    </div>
  );
}