import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Gauge, Zap, ChevronRight } from "lucide-react";

export default function BMWIntroLoader() {
  const [show, setShow] = useState(() => {
    if (typeof window === "undefined") return false;
    return !sessionStorage.getItem("bmw-m5-intro-seen");
  });

  const [rpm, setRpm] = useState(0);
  const [stage, setStage] = useState(0); // 0: Key ON, 1: Engine Start, 2: Revving, 3: Launch

  useEffect(() => {
    if (!show) return;

    // Stage 1: Key Ignition (0.4s)
    const t1 = setTimeout(() => {
      setStage(1);
    }, 500);

    // Stage 2: Engine Rev to 8,000 RPM (1.2s)
    const t2 = setTimeout(() => {
      setStage(2);
      let currentRpm = 0;
      const interval = setInterval(() => {
        currentRpm += 350;
        if (currentRpm >= 8000) {
          currentRpm = 8000;
          clearInterval(interval);
        }
        setRpm(currentRpm);
      }, 35);
    }, 1100);

    // Stage 3: Launch & Reveal (2.8s)
    const t3 = setTimeout(() => {
      setStage(3);
    }, 2900);

    // Stage 4: Hide loader (3.4s)
    const t4 = setTimeout(() => {
      setShow(false);
      sessionStorage.setItem("bmw-m5-intro-seen", "true");
    }, 3500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [show]);

  if (!show) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, scale: 1.05 }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
        className="fixed inset-0 z-[100000] bg-[#040406] text-white flex flex-col items-center justify-center overflow-hidden font-heading select-none pointer-events-auto"
      >
        {/* BMW M-Power Background Tri-Color Diagonal Stripes */}
        <div className="absolute inset-0 opacity-20 pointer-events-none overflow-hidden">
          <div className="absolute -top-1/2 -right-1/4 w-[1200px] h-[1200px] rotate-[-25deg] flex gap-6">
            <div className="w-16 h-full bg-[#0099ff] blur-2xl animate-pulse" />
            <div className="w-16 h-full bg-[#003399] blur-2xl" />
            <div className="w-16 h-full bg-[#ff0000] blur-2xl animate-pulse" />
          </div>
        </div>

        {/* Dynamic Launch Flash Glow */}
        {stage === 3 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 bg-gradient-to-r from-[#0099ff]/40 via-white/50 to-[#ff0000]/40 z-40 pointer-events-none"
          />
        )}

        <div className="relative z-20 flex flex-col items-center max-w-md px-6 text-center">
          
          {/* Top M5 Badge Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 mb-8"
          >
            {/* BMW ///M Tri-Colors */}
            <div className="flex gap-1">
              <span className="w-2.5 h-6 bg-[#0099ff] -skew-x-[20deg] rounded-xs shadow-[0_0_10px_#0099ff]" />
              <span className="w-2.5 h-6 bg-[#003399] -skew-x-[20deg] rounded-xs" />
              <span className="w-2.5 h-6 bg-[#ff0000] -skew-x-[20deg] rounded-xs shadow-[0_0_10px_#ff0000]" />
            </div>
            <span className="text-3xl font-black tracking-widest text-white italic drop-shadow-md">
              M5
            </span>
            <span className="text-xs font-bold tracking-widest text-gray-400 uppercase ml-2 border-l border-white/20 pl-3">
              COMPETITION V8
            </span>
          </motion.div>

          {/* BMW Iconic Kidney Grille & Twin Angel Eyes */}
          <div className="relative w-64 h-32 mb-8 flex items-center justify-center">
            
            {/* Angel Eye L-Headlights (Left) */}
            <motion.div
              animate={{
                opacity: stage >= 1 ? 1 : 0.2,
                boxShadow: stage >= 1 ? "0 0 25px #0099ff" : "none",
              }}
              className="absolute left-2 w-14 h-14 rounded-2xl border-2 border-[#0099ff] flex items-center justify-center"
            >
              <div className="w-8 h-8 rounded-xl border border-white/80 bg-cyan-400/20" />
            </motion.div>

            {/* Angel Eye L-Headlights (Right) */}
            <motion.div
              animate={{
                opacity: stage >= 1 ? 1 : 0.2,
                boxShadow: stage >= 1 ? "0 0 25px #0099ff" : "none",
              }}
              className="absolute right-2 w-14 h-14 rounded-2xl border-2 border-[#0099ff] flex items-center justify-center"
            >
              <div className="w-8 h-8 rounded-xl border border-white/80 bg-cyan-400/20" />
            </motion.div>

            {/* BMW Kidney Grille Outline */}
            <motion.div
              animate={{
                borderColor: stage >= 2 ? "#ff0000" : "#0099ff",
                boxShadow: stage >= 2 ? "0 0 30px rgba(255,0,0,0.5)" : "0 0 15px rgba(0,153,255,0.3)",
              }}
              className="w-36 h-24 rounded-3xl border-2 border-[#0099ff] bg-black/80 backdrop-blur-md flex items-center justify-center gap-2 p-2 relative"
            >
              {/* Left Grille Slots */}
              <div className="flex-1 h-full border border-white/10 rounded-2xl flex justify-around items-center px-1.5 bg-gradient-to-b from-neutral-900 to-black">
                {[1, 2, 3, 4].map((i) => (
                  <span key={i} className="w-1 h-12 bg-white/20 rounded-full" />
                ))}
              </div>

              {/* Right Grille Slots */}
              <div className="flex-1 h-full border border-white/10 rounded-2xl flex justify-around items-center px-1.5 bg-gradient-to-b from-neutral-900 to-black">
                {[1, 2, 3, 4].map((i) => (
                  <span key={i} className="w-1 h-12 bg-white/20 rounded-full" />
                ))}
              </div>
            </motion.div>
          </div>

          {/* Digital Tachometer Gauge */}
          <div className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-xl mb-6 shadow-2xl">
            <div className="flex items-center justify-between text-xs text-gray-400 mb-2 font-mono">
              <span className="flex items-center gap-1.5 text-cyan-400">
                <Gauge size={14} /> TACHOMETER
              </span>
              <span className="text-red-500 font-bold">REDLINE: 8,000 RPM</span>
            </div>

            {/* RPM Counter Number */}
            <div className="text-4xl font-black font-mono tracking-tight text-white mb-2 flex items-baseline justify-center gap-1">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-red-500">
                {rpm.toLocaleString()}
              </span>
              <span className="text-xs font-sans text-gray-400 uppercase font-bold">
                RPM
              </span>
            </div>

            {/* RPM Progress Bar */}
            <div className="w-full h-3 bg-black/60 rounded-full overflow-hidden p-0.5 border border-white/10">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#0099ff] via-[#003399] to-[#ff0000] shadow-[0_0_15px_#ff0000]"
                style={{ width: `${(rpm / 8000) * 100}%` }}
              />
            </div>
          </div>

          {/* Engine Status & Skip Button */}
          <div className="flex items-center justify-between w-full px-2">
            <div className="flex items-center gap-2 text-xs font-mono text-gray-300">
              <span className={`w-2 h-2 rounded-full ${stage >= 2 ? "bg-red-500 animate-ping" : "bg-cyan-400"}`} />
              {stage === 0 && "START ENGINE..."}
              {stage === 1 && "TWIN-TURBO IGNITION..."}
              {stage === 2 && "LAUNCH CONTROL READY..."}
              {stage === 3 && "ENGAGING POWER 8000 RPM!"}
            </div>

            <button
              onClick={() => setShow(false)}
              className="text-xs text-gray-400 hover:text-white flex items-center gap-1 cursor-pointer transition-colors"
            >
              <span>SKIP</span>
              <ChevronRight size={14} />
            </button>
          </div>

        </div>
      </motion.div>
    </AnimatePresence>
  );
}
