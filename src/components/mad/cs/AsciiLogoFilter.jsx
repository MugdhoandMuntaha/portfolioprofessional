import { useState } from "react";
import { motion } from "framer-motion";
import { Terminal, Sparkles } from "lucide-react";

export default function AsciiLogoFilter() {
  const [textInput, setTextInput] = useState("JUNAID");

  const generateAscii = (text) => {
    const banner = [
      "  _  _   _ _  _   _  ___  ",
      " | || | / | \\| | / |/ _ \\ ",
      " | || || || .` || || | | |",
      " |__||_||_||_|\\_||_||_|_| ",
    ];
    return banner.join("\n");
  };

  return (
    <div className="w-full max-w-xl mx-auto p-4 rounded-2xl bg-black border border-cyan-500/30 text-cyan-400 font-mono text-xs shadow-xl my-4 text-left">
      <div className="flex items-center justify-between pb-2 border-b border-gray-800 mb-3">
        <span className="font-bold flex items-center gap-2">
          <Terminal size={14} /> ASCII CANVAS LOGO FILTER
        </span>
        <span className="text-[10px] text-gray-400">JS CANVAS MATRIX</span>
      </div>

      <pre className="p-3 rounded-xl bg-gray-950 border border-gray-800 text-cyan-300 font-mono text-[10px] leading-tight overflow-x-auto select-all">
        {generateAscii(textInput)}
      </pre>
    </div>
  );
}
