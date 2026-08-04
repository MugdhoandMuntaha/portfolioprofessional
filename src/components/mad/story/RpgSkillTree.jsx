import { useState } from "react";
import { motion } from "framer-motion";
import { Shield, Sparkles, CheckCircle2, Lock } from "lucide-react";

const TREE_DATA = [
  { id: "dsa", title: "Data Structures", level: "MAX", unlocked: true, desc: "Arrays, Graphs, Trees, Heaps" },
  { id: "algo", title: "Algorithms & Math", level: "MAX", unlocked: true, desc: "DP, Greedy, Graph Traversal, Complexity" },
  { id: "ml", title: "Machine Learning Core", level: "LVL 4", unlocked: true, desc: "PyTorch, U-Net, PSO Optimization, Computer Vision" },
  { id: "web", title: "Fullstack Architecture", level: "LVL 5", unlocked: true, desc: "React, Vite, Node, Supabase, WebGL" },
  { id: "sys", title: "Distributed Systems", level: "LVL 3", unlocked: true, desc: "Load Balancing, Microservices, Edge Caching" },
];

export default function RpgSkillTree() {
  const [selected, setSelected] = useState(TREE_DATA[0]);

  return (
    <div className="w-full max-w-4xl mx-auto rounded-3xl bg-gray-950 border border-cyan-500/30 p-6 backdrop-blur-xl font-mono text-xs shadow-2xl my-8 text-left">
      <div className="flex items-center justify-between pb-4 border-b border-cyan-500/20 mb-6 text-cyan-400">
        <span className="font-bold text-sm flex items-center gap-2">
          <Shield size={18} /> RPG TECH TALENT TREE [MAD MODE MATRIX]
        </span>
        <span className="text-[10px] text-emerald-400 bg-emerald-950 px-2.5 py-1 rounded-full border border-emerald-500/40">
          POINTS SPENT: 100%
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Nodes Column */}
        <div className="md:col-span-2 space-y-3">
          {TREE_DATA.map((node) => (
            <motion.button
              key={node.id}
              onClick={() => setSelected(node)}
              whileHover={{ scale: 1.02 }}
              className={`w-full p-3.5 rounded-2xl border text-left flex items-center justify-between transition-all ${
                selected.id === node.id
                  ? "bg-cyan-950/60 border-cyan-400 text-white shadow-[0_0_15px_rgba(6,182,212,0.3)]"
                  : "bg-black/60 border-gray-800 text-gray-400 hover:border-gray-700"
              }`}
            >
              <div className="flex items-center gap-3">
                {node.unlocked ? (
                  <CheckCircle2 size={18} className="text-emerald-400" />
                ) : (
                  <Lock size={18} className="text-gray-500" />
                )}
                <div>
                  <h4 className="font-bold text-sm text-gray-200">{node.title}</h4>
                  <p className="text-[10px] text-gray-400">{node.desc}</p>
                </div>
              </div>
              <span className="text-xs font-bold text-cyan-400 bg-black/80 px-2.5 py-1 rounded-lg border border-gray-800">
                {node.level}
              </span>
            </motion.button>
          ))}
        </div>

        {/* Selected Skill Spec Card */}
        <div className="p-4 rounded-2xl bg-black/80 border border-cyan-500/30 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-yellow-400 mb-2">
              <Sparkles size={16} />
              <span className="font-bold text-sm">NODE SPEC</span>
            </div>
            <h3 className="font-bold text-base text-white mb-1">{selected.title}</h3>
            <span className="text-[10px] text-emerald-400 font-bold tracking-widest">{selected.level} UNLOCKED</span>
            <p className="text-gray-400 text-xs mt-3 leading-relaxed">{selected.desc}</p>
          </div>
          <div className="mt-4 pt-3 border-t border-gray-800 text-[10px] text-gray-500">
            Prerequisites fulfilled via BAUST CSE Coursework & Hackathons.
          </div>
        </div>
      </div>
    </div>
  );
}
