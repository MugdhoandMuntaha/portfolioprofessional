import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX, Pause, Play } from "lucide-react";

/**
 * Minimalist Gleamy-styled ambient audio widget matching the editorial monochrome + #FF7E21 design.
 */
export default function AudioPlayer() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const base = import.meta.env.BASE_URL || "/";
  const cleanBase = base.endsWith("/") ? base : base + "/";
  const audioSrc = `${cleanBase}audio/suzume.mp3`;

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.35;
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
        .catch(() => setIsPlaying(false));
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <div className="fixed left-5 sm:left-7 bottom-6 z-30 flex items-center gap-2 bg-black/85 backdrop-blur-md border border-white/15 px-3 py-2 text-white shadow-xl">
      <audio ref={audioRef} src={audioSrc} loop preload="none" />

      <button
        type="button"
        onClick={togglePlay}
        aria-label={isPlaying ? "Pause ambient track" : "Play ambient track"}
        className="w-7 h-7 flex items-center justify-center bg-[#ff7e21] text-black hover:bg-white transition-colors cursor-pointer"
      >
        {isPlaying ? <Pause size={12} /> : <Play size={12} className="ml-0.5" />}
      </button>

      <div className="hidden sm:flex flex-col leading-tight pr-1">
        <span className="font-label text-[10px] uppercase tracking-[0.12em] text-white">
          Suzume
        </span>
        <span className="font-label text-[9px] uppercase tracking-[0.1em] text-[#7e7e7e]">
          RADWIMPS
        </span>
      </div>

      <button
        type="button"
        onClick={toggleMute}
        aria-label={isMuted ? "Unmute audio" : "Mute audio"}
        className="p-1 text-white/70 hover:text-[#ff7e21] transition-colors cursor-pointer"
      >
        {isMuted ? <VolumeX size={13} /> : <Volume2 size={13} />}
      </button>
    </div>
  );
}
