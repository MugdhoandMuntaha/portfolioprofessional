import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Server, Activity, ArrowUpRight } from "lucide-react";

export default function SreUptimeMonitor() {
  const [rps, setRps] = useState(128);
  const [latency, setLatency] = useState(14);

  useEffect(() => {
    const interval = setInterval(() => {
      setRps(Math.floor(Math.random() * 40) + 110);
      setLatency(Math.floor(Math.random() * 6) + 12);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full max-w-2xl mx-auto rounded-2xl bg-black/85 border border-purple-500/30 p-5 backdrop-blur-xl font-mono text-xs shadow-2xl my-6 text-left">
      <div className="flex items-center justify-between pb-3 border-b border-purple-500/20 text-purple-400 mb-4">
        <span className="font-bold flex items-center gap-2">
          <Server size={16} /> SYSTEM SRE & INFRASTRUCTURE UPTIME
        </span>
        <span className="text-[10px] bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-500/40 text-emerald-400 font-bold flex items-center gap-1">
          <Activity size={12} /> 99.99% UPTIME
        </span>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-4 text-center">
        <div className="p-2.5 rounded-xl bg-purple-950/30 border border-purple-500/20">
          <span className="text-[10px] text-gray-400 block">TRAFFIC (RPS)</span>
          <span className="text-base font-black text-cyan-400">{rps} req/s</span>
        </div>
        <div className="p-2.5 rounded-xl bg-purple-950/30 border border-purple-500/20">
          <span className="text-[10px] text-gray-400 block">AVG LATENCY</span>
          <span className="text-base font-black text-emerald-400">{latency} ms</span>
        </div>
        <div className="p-2.5 rounded-xl bg-purple-950/30 border border-purple-500/20">
          <span className="text-[10px] text-gray-400 block">DEPLOY STATUS</span>
          <span className="text-xs font-bold text-emerald-300">PASSING (main@b86)</span>
        </div>
      </div>

      {/* Load Balancer Flow */}
      <div className="p-3 rounded-xl bg-black border border-gray-800 flex items-center justify-between text-[11px]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-gray-300">Edge Gateway (Vercel Edge)</span>
        </div>
        <ArrowUpRight size={14} className="text-purple-400" />
        <span className="text-purple-300 font-bold">Supabase PostgreSQL Replica</span>
      </div>
    </div>
  );
}
