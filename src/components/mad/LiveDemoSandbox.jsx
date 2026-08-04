import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Monitor, Smartphone, Maximize2, X, RefreshCw, Play, CheckCircle } from "lucide-react";

export default function LiveDemoSandbox({ isOpen, onClose }) {
  const [activeProject, setActiveProject] = useState("travelo");
  const [device, setDevice] = useState("desktop");
  const [key, setKey] = useState(0);

  if (!isOpen) return null;

  const projectUrls = {
    travelo: "https://travelo-demo.vercel.app", // Fallback URL or interactive local demo container
    compliance: "https://compliance-os.vercel.app",
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
      >
        <motion.div
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          className="relative w-full max-w-5xl h-[85vh] rounded-2xl bg-gray-950 border border-cyan-500/40 shadow-2xl flex flex-col overflow-hidden font-mono"
        >
          {/* Top Browser Bar */}
          <div className="flex items-center justify-between px-4 py-3 bg-gray-900 border-b border-gray-800 text-xs">
            {/* Window Controls */}
            <div className="flex items-center gap-2">
              <button onClick={onClose} className="w-3 h-3 rounded-full bg-red-500 hover:opacity-80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="ml-2 font-bold text-cyan-400 flex items-center gap-1.5">
                <Play size={12} className="text-emerald-400" /> LIVE SANDBOX PREVIEW
              </span>
            </div>

            {/* Project Switcher Tabs */}
            <div className="flex items-center gap-1 bg-black/60 p-1 rounded-lg border border-gray-800">
              <button
                onClick={() => setActiveProject("travelo")}
                className={`px-3 py-1 rounded-md transition-colors ${
                  activeProject === "travelo" ? "bg-cyan-500/20 text-cyan-400 font-bold border border-cyan-500/40" : "text-gray-400"
                }`}
              >
                Travelo App
              </button>
              <button
                onClick={() => setActiveProject("compliance")}
                className={`px-3 py-1 rounded-md transition-colors ${
                  activeProject === "compliance" ? "bg-cyan-500/20 text-cyan-400 font-bold border border-cyan-500/40" : "text-gray-400"
                }`}
              >
                ComplianceOS
              </button>
            </div>

            {/* Viewport controls */}
            <div className="flex items-center gap-3 text-gray-400">
              <button onClick={() => setDevice("desktop")} className={device === "desktop" ? "text-cyan-400" : ""}>
                <Monitor size={16} />
              </button>
              <button onClick={() => setDevice("mobile")} className={device === "mobile" ? "text-cyan-400" : ""}>
                <Smartphone size={16} />
              </button>
              <button onClick={() => setKey((k) => k + 1)} className="hover:text-white" title="Reload Sandbox">
                <RefreshCw size={14} />
              </button>
              <button onClick={onClose} className="hover:text-red-400">
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Embedded Sandbox Body */}
          <div className="flex-1 bg-gray-900/60 flex items-center justify-center p-4 overflow-hidden relative">
            <div
              className={`transition-all duration-300 h-full rounded-xl overflow-hidden border border-gray-800 bg-black flex flex-col ${
                device === "mobile" ? "w-[375px] h-[667px] shadow-2xl" : "w-full h-full"
              }`}
            >
              {/* Interactive Mock Frame Content */}
              <div className="p-3 bg-gray-950 border-b border-gray-800 text-[11px] text-gray-400 flex justify-between items-center">
                <span className="text-emerald-400 flex items-center gap-1">
                  <CheckCircle size={12} /> Sandbox Active ({activeProject.toUpperCase()})
                </span>
                <span className="text-gray-500">Live Client Build v2.4</span>
              </div>
              <iframe
                key={key}
                src={projectUrls[activeProject]}
                title="Live Sandbox Preview"
                className="w-full flex-1 border-none bg-white"
                sandbox="allow-scripts allow-same-origin allow-forms"
              />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
