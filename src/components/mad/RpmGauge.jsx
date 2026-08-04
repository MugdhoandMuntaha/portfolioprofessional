import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Gauge } from "lucide-react";

export default function RpmGauge() {
  const [rpm, setRpm] = useState(1000);
  const [gear, setGear] = useState("1ST");

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = docHeight > 0 ? scrollTop / docHeight : 0;

      // Map scroll 0..1 to 1000..8000 RPM
      const currentRpm = Math.min(8000, Math.max(1000, Math.floor(1000 + scrollPercent * 7000)));
      setRpm(currentRpm);

      // Gear calculation based on section depth
      if (scrollPercent < 0.15) setGear("1ST");
      else if (scrollPercent < 0.35) setGear("2ND");
      else if (scrollPercent < 0.55) setGear("3RD");
      else if (scrollPercent < 0.75) setGear("4TH");
      else if (scrollPercent < 0.90) setGear("5TH");
      else setGear("6TH");
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isRedline = rpm >= 6800;
  const rotationDeg = -120 + ((rpm - 1000) / 7000) * 240;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`fixed bottom-6 right-6 z-40 p-3 rounded-2xl backdrop-blur-xl border font-mono transition-colors duration-300 shadow-2xl flex items-center gap-4 ${
        isRedline
          ? "bg-red-950/80 border-red-500 text-red-400 shadow-[0_0_25px_rgba(239,68,68,0.5)] animate-pulse"
          : "bg-black/80 border-cyan-500/40 text-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.25)]"
      }`}
    >
      {/* Gauge Dial Visual */}
      <div className="relative w-14 h-14 flex items-center justify-center">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
          <path
            className="text-gray-800"
            strokeWidth="3"
            stroke="currentColor"
            fill="none"
            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
          />
          <path
            className={isRedline ? "text-red-500" : "text-cyan-400"}
            strokeDasharray={`${((rpm - 1000) / 7000) * 100}, 100`}
            strokeWidth="3"
            strokeLinecap="round"
            stroke="currentColor"
            fill="none"
            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
          />
        </svg>

        {/* Pointer Needle */}
        <div
          className="absolute w-full h-full flex items-center justify-center transition-transform duration-75"
          style={{ transform: `rotate(${rotationDeg}deg)` }}
        >
          <div className={`w-0.5 h-6 rounded-full -translate-y-3 ${isRedline ? "bg-red-500" : "bg-red-400"}`} />
        </div>

        <Gauge size={14} className="absolute text-gray-400 opacity-40" />
      </div>

      {/* Digital Stats */}
      <div className="flex flex-col">
        <div className="text-[10px] tracking-widest text-gray-400 flex justify-between">
          <span>ENGINE RPM</span>
          <span className="font-bold text-emerald-400">{gear}</span>
        </div>
        <div className="text-xl font-black tracking-wider flex items-baseline gap-1">
          <span>{rpm.toLocaleString()}</span>
          <span className="text-xs font-normal text-gray-400">RPM</span>
        </div>
        {isRedline && (
          <span className="text-[9px] font-bold tracking-widest text-red-400 animate-bounce">
            ⚠️ REDLINE REV
          </span>
        )}
      </div>
    </motion.div>
  );
}
