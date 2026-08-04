import { useEffect, useState, useRef } from "react";
import { motion, useSpring } from "framer-motion";
import { useTheme } from "../../hooks/useTheme";
import { useMadMode } from "../../hooks/useMadMode";

export default function FlameCursor() {
  const { theme } = useTheme();
  const { isMadMode } = useMadMode();
  const [isHovered, setIsHovered] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [particles, setParticles] = useState([]);
  
  const lastSpawnTime = useRef(0);

  // High-precision smooth mouse springs
  const cursorX = useSpring(-100, { stiffness: 800, damping: 35, mass: 0.5 });
  const cursorY = useSpring(-100, { stiffness: 800, damping: 35, mass: 0.5 });

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let particleId = 0;

    const handleMouseMove = (e) => {
      if (!isVisible) setIsVisible(true);

      const x = e.clientX;
      const y = e.clientY;

      cursorX.set(x);
      cursorY.set(y);

      // Throttle particle spawning to max once every 45ms (MAD Mode only)
      const now = performance.now();
      if (isMadMode && now - lastSpawnTime.current > 45) {
        lastSpawnTime.current = now;

        let pColor = "#f97316";
        let pSymbol = null;

        if (theme === "bmw") {
          const colors = ["#0099ff", "#003399", "#ff0000"];
          pColor = colors[Math.floor(Math.random() * 3)];
          pSymbol = "🏎️";
        } else if (theme === "sakura") {
          pColor = Math.random() > 0.5 ? "#f43f5e" : "#f472b6";
          pSymbol = "🌸";
        } else if (theme === "indigo") {
          pColor = Math.random() > 0.5 ? "#38bdf8" : "#818cf8";
          pSymbol = "❄️";
        } else if (theme === "emerald") {
          pColor = Math.random() > 0.5 ? "#10b981" : "#34d399";
          pSymbol = "🍃";
        } else if (theme === "cyber") {
          pColor = Math.random() > 0.5 ? "#06b6d4" : "#d946ef";
          pSymbol = "⚡";
        } else {
          pColor = Math.random() > 0.5 ? "#f97316" : "#eab308";
        }

        setParticles((prev) => [
          ...prev.slice(-8),
          {
            id: particleId++,
            x: x + (Math.random() * 8 - 4),
            y: y - 16,
            size: Math.random() * 3 + 2,
            color: pColor,
            symbol: pSymbol,
          },
        ]);
      }
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);
    const handleMouseLeave = () => setIsVisible(false);

    const handleMouseOver = (e) => {
      const target = e.target;
      if (
        target.tagName === "BUTTON" ||
        target.tagName === "A" ||
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.closest("button") ||
        target.closest("a") ||
        target.getAttribute("role") === "button"
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mousedown", handleMouseDown, { passive: true });
    window.addEventListener("mouseup", handleMouseUp, { passive: true });
    window.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("mouseover", handleMouseOver, { passive: true });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [cursorX, cursorY, isVisible, theme, isMadMode]);

  // Clean up particles
  useEffect(() => {
    if (particles.length === 0) return;
    const timeout = setTimeout(() => {
      setParticles((prev) => prev.slice(1));
    }, 50);
    return () => clearTimeout(timeout);
  }, [particles]);

  if (!isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[99999] overflow-hidden">
      {/* Particles */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{ opacity: 0.9, scale: 1, y: 0 }}
          animate={{
            opacity: 0,
            scale: 0.2,
            y: -20 - Math.random() * 10,
            x: (Math.random() - 0.5) * 12,
            rotate: Math.random() * 180,
          }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          style={{
            left: p.x,
            top: p.y,
            color: p.color,
            willChange: "transform, opacity",
          }}
          className="absolute font-sans text-xs flex items-center justify-center pointer-events-none"
        >
          {p.symbol ? (
            <span className="text-[10px] drop-shadow-sm">{p.symbol}</span>
          ) : (
            <span
              className="rounded-full blur-[0.5px]"
              style={{
                width: p.size,
                height: p.size,
                backgroundColor: p.color,
              }}
            />
          )}
        </motion.div>
      ))}

      {/* Main Cursor Pointer */}
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          willChange: "transform",
        }}
        animate={{
          scale: isClicking ? 0.85 : isHovered ? 1.3 : 1,
        }}
        transition={{ duration: 0.12 }}
        className="absolute pointer-events-none origin-bottom-left flex items-end"
      >
        <div className="relative -translate-x-1.5 -translate-y-6 flex flex-col items-center">
          
          {/* 1. BMW M-POWER MOTORSPORT STEERING WHEEL CURSOR */}
          {theme === "bmw" && (
            <div className="relative flex flex-col items-center">
              <div className="flex gap-0.5 mb-0.5">
                <span className="w-1 h-3 bg-[#0099ff] -skew-x-[20deg] rounded-xs shadow-[0_0_6px_#0099ff]" />
                <span className="w-1 h-3 bg-[#003399] -skew-x-[20deg] rounded-xs" />
                <span className="w-1 h-3 bg-[#ff0000] -skew-x-[20deg] rounded-xs shadow-[0_0_6px_#ff0000]" />
              </div>
              <div className="text-xl drop-shadow-[0_0_10px_rgba(0,153,255,0.9)]">
                ⚙️
              </div>
              <div className="w-1.5 h-6 bg-gradient-to-b from-[#0099ff] via-[#003399] to-[#ff0000] rounded-b-full -mt-1" />
            </div>
          )}

          {/* 2. SAKURA ROSE CURSOR */}
          {theme === "sakura" && (
            <div className="relative flex flex-col items-center">
              <div className="text-2xl drop-shadow-[0_0_8px_rgba(244,63,94,0.8)]">
                🌸
              </div>
              <div className="w-1 h-5 bg-gradient-to-b from-rose-400 via-rose-600 to-rose-900 rounded-full -mt-1" />
            </div>
          )}

          {/* 3. WINTER INDIGO FROST CURSOR */}
          {theme === "indigo" && (
            <div className="relative flex flex-col items-center">
              <div className="text-2xl drop-shadow-[0_0_8px_rgba(56,189,248,0.9)]">
                ❄️
              </div>
              <div className="w-1.5 h-6 bg-gradient-to-b from-sky-300 via-indigo-500 to-indigo-950 rounded-b-full -mt-1" />
            </div>
          )}

          {/* 4. EMERALD MINT NATURE CURSOR */}
          {theme === "emerald" && (
            <div className="relative flex flex-col items-center">
              <div className="text-2xl drop-shadow-[0_0_8px_rgba(16,185,129,0.9)]">
                🍃
              </div>
              <div className="w-1 h-5 bg-gradient-to-b from-emerald-400 via-teal-600 to-emerald-950 rounded-full -mt-1" />
            </div>
          )}

          {/* 5. MIDNIGHT CYBER PLASMA LASER CURSOR */}
          {theme === "cyber" && (
            <div className="relative flex flex-col items-center">
              <div className="w-4.5 h-4.5 rounded-full bg-gradient-to-r from-cyan-400 via-fuchsia-500 to-indigo-500 shadow-[0_0_10px_#06b6d4] flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-white" />
              </div>
              <div className="w-1 h-5.5 bg-gradient-to-b from-cyan-400 via-fuchsia-500 to-slate-900 rounded-b-full -mt-0.5" />
            </div>
          )}

          {/* 6. AMBER WARMTH BURNING MATCHSTICK CURSOR (Default Fallback) */}
          {(theme === "warm" || theme === "dark" || theme === "light" || !["bmw", "sakura", "indigo", "emerald", "cyber"].includes(theme)) && (
            <>
              <motion.div
                animate={{
                  scaleY: [1, 1.12, 0.92, 1.08, 1],
                  scaleX: [1, 0.92, 1.08, 0.95, 1],
                  rotate: [-1, 2, -2, 1, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: isHovered ? 0.4 : 0.65,
                  ease: "easeInOut",
                }}
                className="relative w-5.5 h-7.5 flex justify-center items-end"
              >
                <div className="absolute w-5.5 h-7.5 bg-gradient-to-t from-orange-600 via-amber-500 to-amber-300 rounded-t-full blur-[2px] opacity-80" />

                <svg
                  viewBox="0 0 24 32"
                  className="w-5.5 h-7.5 drop-shadow-[0_0_6px_rgba(245,158,11,0.8)]"
                >
                  <defs>
                    <linearGradient id="matchFlameGrad" x1="0%" y1="100%" x2="0%" y2="0%">
                      <stop offset="0%" stopColor="#ea580c" />
                      <stop offset="35%" stopColor="#f59e0b" />
                      <stop offset="70%" stopColor="#fbbf24" />
                      <stop offset="100%" stopColor="#fef08a" />
                    </linearGradient>
                    <linearGradient id="matchInnerCore" x1="0%" y1="100%" x2="0%" y2="0%">
                      <stop offset="0%" stopColor="#ffffff" />
                      <stop offset="60%" stopColor="#fef08a" />
                      <stop offset="100%" stopColor="#f59e0b" />
                    </linearGradient>
                  </defs>

                  <path
                    d="M12 2 C18 10, 22 18, 20 24 C18 30, 6 30, 4 24 C2 18, 6 10, 12 2 Z"
                    fill="url(#matchFlameGrad)"
                  />
                  <path
                    d="M12 12 C15 16, 17 21, 16 25 C15 28, 9 28, 8 25 C7 21, 9 16, 12 12 Z"
                    fill="url(#matchInnerCore)"
                    className="opacity-90"
                  />
                </svg>
              </motion.div>

              <div className="w-2.5 h-3 bg-gradient-to-b from-neutral-900 via-stone-800 to-amber-950 rounded-t-full shadow-inner border-t border-amber-500/80 -mt-1 z-10" />
              <div className="w-1.5 h-5.5 bg-gradient-to-b from-amber-700 via-amber-800 to-amber-900 rounded-b-xs shadow-xs rotate-[-12deg] origin-top -mt-0.5" />
            </>
          )}

        </div>
      </motion.div>
    </div>
  );
}
