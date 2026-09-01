import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../hooks/useTheme";
import { Gauge, Flame, Terminal, Snowflake, Leaf } from "lucide-react";

export default function ThemeIntroLoader() {
  const { theme } = useTheme();
  const [activeTheme, setActiveTheme] = useState(theme);
  const [show, setShow] = useState(() => {
    if (typeof window === "undefined") return false;
    // Automatically bypass intro loader for search engine crawlers (Googlebot, Bingbot, Lighthouse)
    if (typeof navigator !== "undefined" && /bot|googlebot|crawler|spider|robot|crawling|lighthouse/i.test(navigator.userAgent)) {
      return false;
    }
    return !sessionStorage.getItem("theme-intro-seen");
  });

  const prevTheme = useRef(theme);
  const [rpm, setRpm] = useState(0);

  useEffect(() => {
    if (theme !== prevTheme.current) {
      prevTheme.current = theme;
      setActiveTheme(theme);
      setShow(true);
    }
  }, [theme]);

  useEffect(() => {
    if (!show) return;

    if (activeTheme === "bmw") {
      setRpm(0);
      let current = 0;
      const interval = setInterval(() => {
        current += 400;
        if (current >= 8000) {
          current = 8000;
          clearInterval(interval);
        }
        setRpm(current);
      }, 30);

      const t = setTimeout(() => {
        setShow(false);
        sessionStorage.setItem("theme-intro-seen", "true");
      }, 2600);

      return () => {
        clearInterval(interval);
        clearTimeout(t);
      };
    } else {
      const t = setTimeout(() => {
        setShow(false);
        sessionStorage.setItem("theme-intro-seen", "true");
      }, 1800);

      return () => clearTimeout(t);
    }
  }, [show, activeTheme]);

  if (!show) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, scale: 1.05 }}
        transition={{ duration: 0.55, ease: "easeInOut" }}
        className="fixed inset-0 z-[100000] bg-[#040406] text-white flex flex-col items-center justify-center overflow-hidden font-heading select-none pointer-events-auto"
      >
        {/* 1. BMW M5 COMPETITION MOTORSPORT INTRO */}
        {activeTheme === "bmw" && (
          <div className="relative z-20 flex flex-col items-center max-w-xl px-6 text-center">
            {/* M-Power Background Stripes */}
            <div className="absolute inset-0 opacity-20 pointer-events-none overflow-hidden">
              <div className="absolute -top-1/2 -right-1/4 w-[1000px] h-[1000px] rotate-[-25deg] flex gap-6">
                <div className="w-16 h-full bg-[#0099ff] blur-2xl animate-pulse" />
                <div className="w-16 h-full bg-[#003399] blur-2xl" />
                <div className="w-16 h-full bg-[#ff0000] blur-2xl animate-pulse" />
              </div>
            </div>

            {/* M5 Header */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 mb-4"
            >
              <div className="flex gap-1">
                <span className="w-2.5 h-6 bg-[#0099ff] -skew-x-[20deg] rounded-xs shadow-[0_0_10px_#0099ff]" />
                <span className="w-2.5 h-6 bg-[#003399] -skew-x-[20deg] rounded-xs" />
                <span className="w-2.5 h-6 bg-[#ff0000] -skew-x-[20deg] rounded-xs shadow-[0_0_10px_#ff0000]" />
              </div>
              <span className="text-3xl font-black tracking-widest text-white italic">
                M5 COMPETITION V8
              </span>
            </motion.div>

            {/* BMW M5 Supercar Showcase Image */}
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="relative w-full max-w-md h-48 rounded-2xl overflow-hidden border border-[#0099ff]/40 shadow-[0_0_35px_rgba(0,153,255,0.4)] mb-4 group"
            >
              <img
                src="/images/bmw_m5.jpg"
                alt="BMW M5 Competition"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              
              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between font-mono text-xs text-white">
                <span className="px-2.5 py-1 rounded-full bg-blue-600/80 backdrop-blur-md border border-cyan-400/50 font-bold">
                  4.4L TWINTURBO V8
                </span>
                <span className="px-2.5 py-1 rounded-full bg-red-600/80 backdrop-blur-md border border-red-400/50 font-bold">
                  617 HORSEPOWER
                </span>
              </div>
            </motion.div>

            {/* Tachometer Bar */}
            <div className="w-full max-w-md bg-white/5 border border-white/10 rounded-2xl p-3.5 backdrop-blur-xl">
              <div className="flex items-center justify-between text-xs text-gray-400 mb-1 font-mono">
                <span className="flex items-center gap-1.5 text-cyan-400">
                  <Gauge size={14} /> M-LAUNCH CONTROL
                </span>
                <span className="text-red-500 font-bold">8,000 RPM</span>
              </div>
              <div className="text-3xl font-black font-mono tracking-tight text-white mb-2">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0099ff] via-[#003399] to-[#ff0000]">
                  {rpm.toLocaleString()}
                </span>{" "}
                <span className="text-xs font-sans text-gray-400">RPM</span>
              </div>
              <div className="w-full h-2.5 bg-black/60 rounded-full overflow-hidden p-0.5 border border-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#0099ff] via-[#003399] to-[#ff0000]"
                  style={{ width: `${(rpm / 8000) * 100}%` }}
                />
              </div>
            </div>
          </div>
        )}

        {/* 2. SAKURA ROSE SPRING INTRO */}
        {activeTheme === "sakura" && (
          <div className="relative z-20 flex flex-col items-center text-center">
            <motion.div
              initial={{ scale: 0.5, rotate: -20, opacity: 0 }}
              animate={{ scale: [0.5, 1.2, 1], rotate: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="text-7xl mb-4 drop-shadow-[0_0_30px_rgba(244,63,94,0.8)]"
            >
              🌸
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl font-bold bg-gradient-to-r from-rose-400 via-pink-400 to-rose-600 bg-clip-text text-transparent mb-2"
            >
              SAKURA ROSE
            </motion.h2>
            <p className="text-xs text-rose-300 font-sans tracking-widest uppercase">
              Spring Blossom Atmosphere
            </p>
          </div>
        )}

        {/* 3. COOL INDIGO / FROST INTRO */}
        {activeTheme === "indigo" && (
          <div className="relative z-20 flex flex-col items-center text-center">
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: [0.5, 1.2, 1], opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="p-5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-sky-400 mb-4 shadow-[0_0_30px_rgba(56,189,248,0.5)]"
            >
              <Snowflake size={48} className="animate-spin" style={{ animationDuration: "10s" }} />
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl font-bold bg-gradient-to-r from-sky-400 via-indigo-400 to-indigo-600 bg-clip-text text-transparent mb-2"
            >
              COOL INDIGO
            </motion.h2>
            <p className="text-xs text-sky-300 font-sans tracking-widest uppercase">
              Glacier Frost Atmosphere
            </p>
          </div>
        )}

        {/* 4. EMERALD MINT / NATURE INTRO */}
        {activeTheme === "emerald" && (
          <div className="relative z-20 flex flex-col items-center text-center">
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: [0.5, 1.2, 1], opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="p-5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 mb-4 shadow-[0_0_30px_rgba(16,185,129,0.5)]"
            >
              <Leaf size={48} />
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl font-bold bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-600 bg-clip-text text-transparent mb-2"
            >
              EMERALD MINT
            </motion.h2>
            <p className="text-xs text-emerald-300 font-sans tracking-widest uppercase">
              Nature Fireflies Atmosphere
            </p>
          </div>
        )}

        {/* 5. AMBER WARMTH / FIRE INTRO */}
        {activeTheme === "warm" && (
          <div className="relative z-20 flex flex-col items-center text-center">
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: [0.5, 1.2, 1], opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="p-5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-500 mb-4 shadow-[0_0_30px_rgba(249,115,22,0.6)]"
            >
              <Flame size={48} className="animate-pulse" />
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl font-bold bg-gradient-to-r from-amber-400 via-orange-500 to-red-500 bg-clip-text text-transparent mb-2"
            >
              AMBER WARMTH
            </motion.h2>
            <p className="text-xs text-amber-300 font-sans tracking-widest uppercase">
              Scorching Inferno Atmosphere
            </p>
          </div>
        )}

        {/* 6. MIDNIGHT CYBER INTRO */}
        {activeTheme === "cyber" && (
          <div className="relative z-20 flex flex-col items-center text-center">
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: [0.5, 1.2, 1], opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="p-5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 mb-4 shadow-[0_0_30px_rgba(6,182,212,0.6)]"
            >
              <Terminal size={48} />
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl font-bold bg-gradient-to-r from-cyan-400 via-fuchsia-500 to-indigo-500 bg-clip-text text-transparent mb-2"
            >
              MIDNIGHT CYBER
            </motion.h2>
            <p className="text-xs text-cyan-300 font-mono tracking-widest uppercase">
              SYSTEM_BOOT // PROTOCOL_READY
            </p>
          </div>
        )}

        {/* Skip button */}
        <button
          onClick={() => setShow(false)}
          className="absolute bottom-6 right-6 text-xs text-gray-500 hover:text-white transition-colors cursor-pointer"
        >
          SKIP
        </button>
      </motion.div>
    </AnimatePresence>
  );
}
