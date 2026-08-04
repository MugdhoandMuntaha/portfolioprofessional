import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap } from "lucide-react";

const GEAR_MAP = [
  { id: "hero", gear: "1", name: "LAUNCH / INTRO" },
  { id: "projects", gear: "2", name: "PROJECTS DOCK" },
  { id: "about", gear: "3", name: "BIOGRAPHY / ABOUT" },
  { id: "skills", gear: "4", name: "STACK / SKILLS" },
  { id: "publications", gear: "5", name: "RESEARCH & PUBS" },
  { id: "contact", gear: "6", name: "OVERDRIVE / CONTACT" },
];

export default function GearShiftIndicator() {
  const [currentGear, setCurrentGear] = useState(GEAR_MAP[0]);
  const [isShifting, setIsShifting] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 250;
      for (let i = GEAR_MAP.length - 1; i >= 0; i--) {
        const el = document.getElementById(GEAR_MAP[i].id);
        if (el && scrollPos >= el.offsetTop) {
          if (currentGear.gear !== GEAR_MAP[i].gear) {
            setIsShifting(true);
            setCurrentGear(GEAR_MAP[i]);
            setTimeout(() => setIsShifting(false), 400);
          }
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [currentGear]);

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      className="fixed top-24 left-6 z-40 hidden lg:flex items-center gap-3 p-2.5 px-4 rounded-xl bg-black/80 backdrop-blur-xl border border-cyan-500/30 text-cyan-400 font-mono shadow-[0_0_20px_rgba(6,182,212,0.2)]"
    >
      <div className="flex items-center gap-2">
        <Zap size={14} className="text-yellow-400 animate-pulse" />
        <span className="text-[10px] tracking-widest text-gray-400">GEAR RATIO</span>
      </div>

      <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-cyan-950/60 border border-cyan-500/40 text-cyan-300 font-bold text-lg">
        <AnimatePresence mode="wait">
          <motion.span
            key={currentGear.gear}
            initial={{ y: -10, opacity: 0, scale: 0.5 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 10, opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.2 }}
          >
            {currentGear.gear}
          </motion.span>
        </AnimatePresence>
      </div>

      <div className="flex flex-col text-[11px]">
        <span className={`font-bold tracking-wider ${isShifting ? "text-yellow-400 animate-bounce" : "text-white"}`}>
          {isShifting ? "SHIFTING..." : currentGear.name}
        </span>
        <span className="text-[9px] text-gray-500">TRANSMISSION: SEQUENTIAL</span>
      </div>
    </motion.div>
  );
}
