import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Music, Volume2, VolumeX, Pause, Play, Sparkles } from "lucide-react";
import { useTheme } from "../../hooks/useTheme";

export default function AudioPlayer() {
  const { theme } = useTheme();
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showNotification, setShowNotification] = useState(true);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.45; // Smooth ambient volume

    const attemptPlay = () => {
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          // Browser prevented autoplay before interaction
          setIsPlaying(false);
        });
    };

    attemptPlay();

    // Auto-start on first user interaction anywhere on the website
    const handleFirstInteraction = () => {
      if (audio.paused) {
        audio
          .play()
          .then(() => {
            setIsPlaying(true);
          })
          .catch(() => {});
      }
      window.removeEventListener("click", handleFirstInteraction);
      window.removeEventListener("keydown", handleFirstInteraction);
      window.removeEventListener("touchstart", handleFirstInteraction);
    };

    window.addEventListener("click", handleFirstInteraction);
    window.addEventListener("keydown", handleFirstInteraction);
    window.addEventListener("touchstart", handleFirstInteraction);

    // Auto notification dismiss
    const timer = setTimeout(() => setShowNotification(false), 8000);

    return () => {
      window.removeEventListener("click", handleFirstInteraction);
      window.removeEventListener("keydown", handleFirstInteraction);
      window.removeEventListener("touchstart", handleFirstInteraction);
      clearTimeout(timer);
    };
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  // Theme Accent colors
  let themeBg = "from-amber-500/20 via-orange-500/10 to-transparent border-amber-500/30 text-amber-400";
  if (theme === "sakura") {
    themeBg = "from-rose-500/20 via-pink-500/10 to-transparent border-rose-500/30 text-rose-400";
  } else if (theme === "indigo") {
    themeBg = "from-sky-500/20 via-indigo-500/10 to-transparent border-sky-500/30 text-sky-400";
  } else if (theme === "emerald") {
    themeBg = "from-emerald-500/20 via-teal-500/10 to-transparent border-emerald-500/30 text-emerald-400";
  } else if (theme === "cyber") {
    themeBg = "from-cyan-500/20 via-fuchsia-500/10 to-transparent border-cyan-500/30 text-cyan-400";
  }

  return (
    <>
      {/* HTML5 Audio element */}
      <audio
        ref={audioRef}
        src="/audio/suzume.mp3"
        loop
        preload="auto"
      />

      {/* Floating Audio Control Dock (Bottom Left) */}
      <div className="fixed bottom-5 left-5 z-[9999] flex items-center gap-3">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className={`flex items-center gap-3 px-3.5 py-2.5 rounded-full bg-gray-900/90 dark:bg-black/80 backdrop-blur-xl border ${themeBg} shadow-2xl`}
        >
          {/* Animated Equalizer Bars when playing */}
          <button
            onClick={togglePlay}
            className="flex items-center gap-2 group cursor-pointer focus:outline-none"
            title={isPlaying ? "Pause Suzume" : "Play Suzume"}
          >
            <div className="p-2 rounded-full bg-white/10 group-hover:scale-110 transition-transform">
              {isPlaying ? (
                <Pause size={14} className="text-white" />
              ) : (
                <Play size={14} className="text-white fill-white ml-0.5" />
              )}
            </div>

            {/* Equalizer Wave */}
            <div className="flex items-end gap-0.5 h-4 w-5">
              {[0.4, 0.8, 0.5, 0.9, 0.3].map((h, idx) => (
                <motion.div
                  key={idx}
                  animate={{
                    height: isPlaying ? ["20%", `${h * 100}%`, "30%"] : "20%",
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 0.5 + idx * 0.15,
                    ease: "easeInOut",
                  }}
                  className={`w-0.5 rounded-full bg-current ${isPlaying ? "opacity-100" : "opacity-40"}`}
                />
              ))}
            </div>
          </button>

          {/* Song Title Ticker */}
          <div className="hidden sm:flex flex-col text-left">
            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 flex items-center gap-1">
              <Music size={10} className="animate-spin-slow" />
              Ambient Track
            </span>
            <span className="text-xs font-semibold text-white tracking-tight truncate max-w-[140px]">
              Suzume – RADWIMPS
            </span>
          </div>

          {/* Volume Mute Toggle */}
          <button
            onClick={toggleMute}
            className="p-2 rounded-full text-gray-400 hover:text-white transition-colors cursor-pointer"
            title={isMuted ? "Unmute" : "Mute"}
          >
            {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
          </button>
        </motion.div>
      </div>
    </>
  );
}
