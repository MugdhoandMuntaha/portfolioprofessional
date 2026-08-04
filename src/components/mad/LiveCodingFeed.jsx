import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Terminal, Code2, Flame, Clock } from "lucide-react";

export default function LiveCodingFeed() {
  const [stats, setStats] = useState({
    hoursThisWeek: 42.8,
    activeLanguage: "Python & TypeScript",
    todayCommitCount: 14,
    streakDays: 28,
    status: "BUILDING IN PRODUCTION",
  });

  useEffect(() => {
    // Simulate real-time ticker updating seconds logged
    const interval = setInterval(() => {
      setStats((prev) => ({
        ...prev,
        hoursThisWeek: parseFloat((prev.hoursThisWeek + 0.001).toFixed(3)),
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-2xl mx-auto rounded-2xl bg-black/80 border border-emerald-500/30 p-5 backdrop-blur-xl shadow-2xl font-mono text-xs my-8 text-left"
    >
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-emerald-500/20 text-emerald-400 mb-4">
        <div className="flex items-center gap-2 font-bold">
          <Terminal size={16} />
          <span>WAKATIME / GITHUB LIVE METRICS</span>
        </div>
        <div className="flex items-center gap-1.5 text-[10px] bg-emerald-950/80 px-2.5 py-1 rounded-full border border-emerald-500/40 text-emerald-300">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span>REALTIME FEED</span>
        </div>
      </div>

      {/* Grid Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
        <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/20 flex flex-col">
          <span className="text-gray-400 text-[10px] flex items-center gap-1">
            <Clock size={12} className="text-emerald-400" /> LOGGED THIS WEEK
          </span>
          <span className="text-lg font-black text-emerald-400 mt-1">{stats.hoursThisWeek} hrs</span>
        </div>

        <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/20 flex flex-col">
          <span className="text-gray-400 text-[10px] flex items-center gap-1">
            <Code2 size={12} className="text-cyan-400" /> ACTIVE STACK
          </span>
          <span className="text-sm font-bold text-cyan-300 mt-1 truncate">{stats.activeLanguage}</span>
        </div>

        <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/20 flex flex-col">
          <span className="text-gray-400 text-[10px] flex items-center gap-1">
            <Flame size={12} className="text-orange-400" /> COMMIT STREAK
          </span>
          <span className="text-lg font-black text-orange-400 mt-1">{stats.streakDays} Days</span>
        </div>

        <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/20 flex flex-col">
          <span className="text-gray-400 text-[10px]">COMMITS TODAY</span>
          <span className="text-lg font-black text-purple-400 mt-1">+{stats.todayCommitCount} Push</span>
        </div>
      </div>

      {/* Terminal Footer Bar */}
      <div className="p-2 rounded-lg bg-black border border-gray-800 text-gray-400 text-[10px] flex items-center justify-between">
        <span className="flex items-center gap-2">
          <span className="text-emerald-400 font-bold">$</span> wakatime --status
        </span>
        <span className="text-emerald-400 font-bold tracking-wider">{stats.status}</span>
      </div>
    </motion.div>
  );
}
