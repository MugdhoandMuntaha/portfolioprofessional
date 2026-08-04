import { useState } from "react";
import { motion } from "framer-motion";
import { Network, ArrowRight, CheckCircle } from "lucide-react";

export default function NfaDfaVisualizer() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    { name: "NFA Definition", desc: "q0 --a--> {q0, q1}, q0 --b--> {q0}", states: ["q0", "q1"] },
    { name: "Subset Construction", desc: "q0' = {q0}, q1' = {q0, q1}", states: ["{q0}", "{q0, q1}"] },
    { name: "DFA Minimization", desc: "Minimized DFA with 2 deterministic states.", states: ["D0", "D1"] },
  ];

  return (
    <div className="w-full max-w-2xl mx-auto rounded-3xl bg-black/85 border border-purple-500/40 p-5 backdrop-blur-xl font-mono text-xs shadow-2xl my-6 text-left">
      <div className="flex items-center justify-between pb-3 border-b border-purple-500/20 text-purple-400 mb-4">
        <span className="font-bold flex items-center gap-2 text-sm">
          <Network size={16} /> NFA → DFA AUTOMATA CONVERTER (CSE 2203)
        </span>
        <span className="text-[10px] bg-purple-950 px-2.5 py-0.5 rounded border border-purple-500/40 text-purple-300 font-bold">
          STEP {activeStep + 1} / 3
        </span>
      </div>

      <div className="p-4 rounded-2xl bg-gray-950 border border-gray-800 mb-4">
        <h4 className="font-bold text-sm text-purple-300 mb-1">{steps[activeStep].name}</h4>
        <p className="text-gray-400 text-xs">{steps[activeStep].desc}</p>
        <div className="flex gap-3 mt-4">
          {steps[activeStep].states.map((st, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="px-4 py-2 rounded-xl bg-purple-950/60 border border-purple-500/40 text-purple-300 font-bold shadow-md"
            >
              STATE: {st}
            </motion.div>
          ))}
        </div>
      </div>

      <div className="flex justify-between items-center pt-2 border-t border-gray-800">
        <button
          onClick={() => setActiveStep((s) => (s + 1) % 3)}
          className="px-4 py-1.5 rounded-lg bg-purple-500 text-black font-bold flex items-center gap-1.5 hover:bg-purple-400"
        >
          NEXT CONVERSION STEP <ArrowRight size={14} />
        </button>
        <span className="text-emerald-400 font-bold text-[11px] flex items-center gap-1">
          <CheckCircle size={14} /> DFA EQUIVALENT VERIFIED
        </span>
      </div>
    </div>
  );
}
