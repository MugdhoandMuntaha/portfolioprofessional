import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../hooks/useTheme";

export default function HeadlightToggle() {
  const { theme, setTheme } = useTheme();
  const [isFlashing, setIsFlashing] = useState(false);

  const toggleHeadlights = () => {
    setIsFlashing(true);
    const newTheme = theme === "dark" || theme === "bmw" ? "light" : "dark";
    setTheme(newTheme);
    setTimeout(() => setIsFlashing(false), 700);
  };

  const isDark = theme === "dark" || theme === "bmw";

  return (
    <>
      {/* Sweeping Headlight Flash Light Effect */}
      <AnimatePresence>
        {isFlashing && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: [0, 0.9, 0], scale: [0.8, 1.2, 1] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="fixed inset-0 z-50 pointer-events-none flex justify-around items-center"
          >
            <div className="w-[45vw] h-[45vw] rounded-full bg-gradient-to-r from-yellow-100/40 via-cyan-300/30 to-transparent blur-3xl transform -rotate-12" />
            <div className="w-[45vw] h-[45vw] rounded-full bg-gradient-to-l from-yellow-100/40 via-cyan-300/30 to-transparent blur-3xl transform rotate-12" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Headlight Switch Button */}
      <motion.button
        onClick={toggleHeadlights}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="relative inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 border border-yellow-500/40 text-yellow-400 font-mono text-xs shadow-[0_0_15px_rgba(234,179,8,0.3)] transition-colors hover:border-yellow-400"
        title="Flick Headlights (Toggle Light/Dark Theme)"
      >
        <div className="flex gap-1 items-center">
          <div className={`w-2.5 h-2.5 rounded-full ${isDark ? "bg-yellow-400 shadow-[0_0_8px_#facc15]" : "bg-gray-600"}`} />
          <div className={`w-2.5 h-2.5 rounded-full ${isDark ? "bg-yellow-400 shadow-[0_0_8px_#facc15]" : "bg-gray-600"}`} />
        </div>
        <span className="font-bold tracking-wider">{isDark ? "HEADLIGHTS: HIGH BEAM" : "HEADLIGHTS: OFF"}</span>
      </motion.button>
    </>
  );
}
