import { useState } from "react";
import { motion } from "framer-motion";
import { Cpu, Play, RotateCcw, CheckCircle2, XCircle } from "lucide-react";

export default function TuringMachineSim() {
  const [inputStr, setInputStr] = useState("aabb");
  const [tape, setTape] = useState(["a", "a", "b", "b", "B", "B"]);
  const [headIndex, setHeadIndex] = useState(0);
  const [state, setState] = useState("q0");
  const [status, setStatus] = useState("READY");

  const loadInput = (str) => {
    setInputStr(str);
    const chars = str.split("").concat(["B", "B"]);
    setTape(chars);
    setHeadIndex(0);
    setState("q0");
    setStatus("READY");
  };

  const runStep = () => {
    if (headIndex >= tape.length) {
      if (state === "q_accept") {
        setStatus("ACCEPTED (HALT)");
      } else {
        setStatus("REJECTED");
      }
      return;
    }

    const curr = tape[headIndex];
    if (state === "q0" && curr === "a") {
      const nextTape = [...tape];
      nextTape[headIndex] = "X";
      setTape(nextTape);
      setState("q1");
      setHeadIndex(headIndex + 1);
    } else if (state === "q1" && curr === "b") {
      const nextTape = [...tape];
      nextTape[headIndex] = "Y";
      setTape(nextTape);
      setState("q_accept");
      setHeadIndex(headIndex + 1);
      setStatus("ACCEPTED (HALT)");
    } else {
      setHeadIndex(headIndex + 1);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto rounded-3xl bg-black/85 border border-emerald-500/40 p-5 backdrop-blur-xl font-mono text-xs shadow-2xl my-6 text-left">
      <div className="flex items-center justify-between pb-3 border-b border-emerald-500/20 text-emerald-400 mb-4">
        <span className="font-bold flex items-center gap-2 text-sm">
          <Cpu size={16} /> INTERACTIVE TURING MACHINE (CSE 2203)
        </span>
        <span className="text-[10px] bg-emerald-950 px-2.5 py-0.5 rounded border border-emerald-500/40 text-emerald-300 font-bold">
          STATE: {state}
        </span>
      </div>

      {/* Input String Controller */}
      <div className="flex items-center gap-2 mb-4">
        <span className="text-gray-400 text-[11px]">INPUT STRING:</span>
        <input
          type="text"
          value={inputStr}
          onChange={(e) => loadInput(e.target.value)}
          className="px-3 py-1 rounded-lg bg-gray-900 border border-gray-700 text-emerald-300 font-mono text-xs focus:outline-none focus:border-emerald-400"
          placeholder="e.g. aabb"
        />
        <button
          onClick={() => loadInput(inputStr)}
          className="px-2.5 py-1 rounded-lg bg-gray-800 text-gray-300 hover:text-white text-[11px]"
        >
          LOAD
        </button>
      </div>

      {/* Tape Tape Visualizer */}
      <div className="flex justify-center items-center gap-2 mb-6 my-4 overflow-x-auto py-2">
        {tape.map((symbol, idx) => (
          <motion.div
            key={idx}
            animate={{ scale: headIndex === idx ? 1.15 : 1 }}
            className={`w-11 h-11 rounded-xl border-2 flex items-center justify-center font-bold text-base transition-colors ${
              headIndex === idx
                ? "bg-emerald-500 border-white text-black shadow-[0_0_15px_rgba(16,185,129,0.8)]"
                : "bg-gray-900 border-gray-800 text-gray-300"
            }`}
          >
            {symbol}
          </motion.div>
        ))}
      </div>

      {/* Control Buttons */}
      <div className="flex items-center justify-between pt-2 border-t border-gray-800">
        <div className="flex gap-2">
          <button
            onClick={runStep}
            className="px-3.5 py-1.5 rounded-lg bg-emerald-500 text-black font-bold flex items-center gap-1.5 hover:bg-emerald-400"
          >
            <Play size={14} /> STEP MACHINE
          </button>
          <button
            onClick={() => loadInput(inputStr)}
            className="px-3 py-1.5 rounded-lg bg-gray-800 text-gray-300 hover:text-white flex items-center gap-1"
          >
            <RotateCcw size={14} /> RESET TAPE
          </button>
        </div>
        <span
          className={`font-bold text-[11px] flex items-center gap-1 ${
            status.includes("ACCEPTED") ? "text-emerald-400" : status.includes("REJECTED") ? "text-red-400" : "text-yellow-400"
          }`}
        >
          {status.includes("ACCEPTED") ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
          STATUS: {status}
        </span>
      </div>
    </div>
  );
}
