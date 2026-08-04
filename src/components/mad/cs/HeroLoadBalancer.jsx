import { motion } from "framer-motion";
import { Server, Cpu, ArrowRight } from "lucide-react";

export default function HeroLoadBalancer() {
  return (
    <div className="w-full max-w-md mx-auto p-3 rounded-2xl bg-black/80 border border-cyan-500/30 text-cyan-400 font-mono text-[11px] shadow-lg my-4">
      <div className="flex items-center justify-between pb-2 border-b border-gray-800 text-[10px] text-gray-400 mb-2">
        <span>LIVE RPS TRAFFIC FLOW DIAGRAM</span>
        <span className="text-emerald-400 font-bold">142 REQ/SEC</span>
      </div>

      <div className="flex items-center justify-between text-center px-2 py-1">
        <div className="flex flex-col items-center">
          <div className="w-7 h-7 rounded-lg bg-cyan-950 border border-cyan-400 flex items-center justify-center">
            <Cpu size={14} />
          </div>
          <span className="text-[9px] text-gray-400 mt-1">CLIENT</span>
        </div>

        <motion.div
          animate={{ x: [0, 20, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex items-center text-cyan-400"
        >
          <ArrowRight size={14} />
        </motion.div>

        <div className="flex flex-col items-center">
          <div className="w-7 h-7 rounded-lg bg-purple-950 border border-purple-400 flex items-center justify-center">
            <Server size={14} />
          </div>
          <span className="text-[9px] text-gray-400 mt-1">NGINX BALANCER</span>
        </div>

        <motion.div
          animate={{ x: [0, 20, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
          className="flex items-center text-purple-400"
        >
          <ArrowRight size={14} />
        </motion.div>

        <div className="flex flex-col items-center">
          <div className="w-7 h-7 rounded-lg bg-emerald-950 border border-emerald-400 flex items-center justify-center">
            <Server size={14} />
          </div>
          <span className="text-[9px] text-gray-400 mt-1">VITE CLUSTER</span>
        </div>
      </div>
    </div>
  );
}
