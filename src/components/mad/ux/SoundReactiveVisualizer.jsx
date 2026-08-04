import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Volume2 } from "lucide-react";

export default function SoundReactiveVisualizer() {
  const [bars, setBars] = useState([20, 45, 80, 50, 90, 30, 60, 40, 70, 25]);

  useEffect(() => {
    const interval = setInterval(() => {
      setBars(Array.from({ length: 10 }, () => Math.floor(Math.random() * 85) + 15));
    }, 150);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/80 border border-cyan-500/40 text-cyan-400 font-mono text-xs shadow-[0_0_15px_rgba(6,182,212,0.3)]">
      <Volume2 size={14} className="animate-pulse text-emerald-400" />
      <div className="flex items-end gap-0.5 h-4 w-16">
        {bars.map((h, i) => (
          <motion.div
            key={i}
            className="w-1 bg-cyan-400 rounded-t-xs"
            animate={{ height: `${h}%` }}
            transition={{ duration: 0.1 }}
          />
        ))}
      </div>
      <span className="text-[10px] text-gray-400 font-bold ml-1">AUDIO WAVE</span>
    </div>
  );
}
