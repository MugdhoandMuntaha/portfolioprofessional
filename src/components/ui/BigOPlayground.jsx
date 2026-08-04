import { useState } from "react";
import { Cpu, Zap, Activity } from "lucide-react";

const algos = [
  { name: "O(1) Constant", time: "~0.001 ms", ops: "Direct Map Lookup" },
  { name: "O(log N) Binary Search", time: "~0.042 ms", ops: "Divide & Conquer" },
  { name: "O(N) Linear Scan", time: "~1.240 ms", ops: "Sequential Array Sweep" },
  { name: "O(N log N) QuickSort", time: "~4.890 ms", ops: "Recursive Partitioning" },
  { name: "O(N²) BubbleSort", time: "~142.50 ms", ops: "Nested Pair Swapping" },
];

export default function BigOPlayground() {
  const [selectedAlgo, setSelectedAlgo] = useState(algos[1]);

  return (
    <div className="my-8 p-5 rounded-3xl bg-gray-950 border border-purple-500/30 text-white font-mono shadow-2xl backdrop-blur-md">
      <div className="flex items-center justify-between border-b border-gray-800 pb-3 mb-4">
        <div className="flex items-center gap-2 text-purple-400 font-bold text-sm">
          <Activity size={18} className="text-purple-400 animate-pulse" />
          <span>ALGORITHM BIG-O COMPLEXITY INSPECTOR [MAD MODE]</span>
        </div>
        <span className="text-xs text-purple-300 bg-purple-950/80 px-2.5 py-1 rounded-full border border-purple-500/40">
          BENCHMARK N = 100,000
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="space-y-2">
          {algos.map((a, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedAlgo(a)}
              className={`w-full text-left px-3 py-2 rounded-xl text-xs font-mono transition-all cursor-pointer border ${
                selectedAlgo.name === a.name
                  ? "bg-purple-900/50 border-purple-500 text-purple-300 font-bold"
                  : "bg-gray-900 border-gray-800 text-gray-400 hover:bg-gray-800"
              }`}
            >
              {a.name}
            </button>
          ))}
        </div>

        <div className="md:col-span-2 p-4 rounded-2xl bg-black/60 border border-purple-500/20 flex flex-col justify-between">
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-purple-300">{selectedAlgo.name}</h4>
            <p className="text-xs text-gray-400">Operation Mechanics: {selectedAlgo.ops}</p>
          </div>
          <div className="pt-4 flex items-center justify-between border-t border-gray-800 text-xs">
            <span className="text-gray-400">Execution Latency:</span>
            <span className="text-emerald-400 font-bold text-sm">{selectedAlgo.time}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
