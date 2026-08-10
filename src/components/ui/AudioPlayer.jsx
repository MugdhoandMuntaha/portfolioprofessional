import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Music, Volume2, VolumeX, Pause, Play, Sparkles, X } from "lucide-react";
import { useTheme } from "../../hooks/useTheme";

export default function AudioPlayer() {
  const { theme } = useTheme();
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showNotification, setShowNotification] = useState(true);
  const [hasError, setHasError] = useState(false);

  // Compute production-safe asset path respecting Vite base URL configuration
  const base = import.meta.env.BASE_URL || "/";
  const cleanBase = base.endsWith("/") ? base : base + "/";
  const audioSrc = `${cleanBase}audio/suzume.mp3`;

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.45; // Smooth ambient volume

    const attemptPlay = () => {
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          setHasError(false);
        })
        .catch((err) => {
          // Browser autoplay policy blocked audio execution prior to user gesture
          console.log("Autoplay paused until user interaction:", err?.message || err);
          setIsPlaying(false);
        });
    };

    attemptPlay();

    // Auto-start on first user interaction anywhere on the website (capture phase)
    const handleFirstInteraction = () => {
      if (audio.paused) {
        audio
          .play()
          .then(() => {
            setIsPlaying(true);
            setHasError(false);
          })
          .catch(() => {});
      }
      removeListeners();
    };

    const removeListeners = () => {
      window.removeEventListener("click", handleFirstInteraction, true);
      window.removeEventListener("keydown", handleFirstInteraction, true);
      window.removeEventListener("touchstart", handleFirstInteraction, true);
      window.removeEventListener("pointerdown", handleFirstInteraction, true);
    };

    window.addEventListener("click", handleFirstInteraction, { capture: true });
    window.addEventListener("keydown", handleFirstInteraction, { capture: true });
    window.addEventListener("touchstart", handleFirstInteraction, { capture: true });
    window.addEventListener("pointerdown", handleFirstInteraction, { capture: true });

    // Auto notification dismiss timer
    const timer = setTimeout(() => setShowNotification(false), 10000);

    return () => {
      removeListeners();
      clearTimeout(timer);
    };
  }, [audioSrc]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      if (hasError || !audio.src) {
        audio.src = audioSrc;
        audio.load();
      }
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          setHasError(false);
        })
        .catch((err) => {
          console.error("Playback error:", err);
          setIsPlaying(false);
        });
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleAudioError = (e) => {
    console.warn("Audio element failed to load source:", audioSrc, e);
    setHasError(true);
    setIsPlaying(false);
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
        src={audioSrc}
        loop
        preload="auto"
        onError={handleAudioError}
      />

      {/* Floating Audio Control Dock & Prompt (Bottom Left) */}
      <div className="fixed bottom-5 left-5 z-[9999] flex flex-col gap-2.5 items-start select-none">
        {/* Autoplay interactive banner / notification prompt */}
        <AnimatePresence>
          {showNotification && !isPlaying && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gray-900/95 dark:bg-black/90 text-xs text-gray-200 border border-gray-700/80 shadow-2xl backdrop-blur-md max-w-xs"
            >
              <Sparkles size={14} className="text-amber-400 shrink-0 animate-pulse" />
              <span>Click anywhere or press <strong>Play</strong> for ambient music</span>
              <button
                onClick={() => setShowNotification(false)}
                className="p-1 hover:text-white text-gray-400 rounded-full transition-colors cursor-pointer ml-1"
                title="Dismiss"
              >
                <X size={13} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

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
              <Music size={10} className={isPlaying ? "animate-spin-slow text-emerald-400" : ""} />
              {hasError ? "Audio Error" : "Ambient Track"}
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
