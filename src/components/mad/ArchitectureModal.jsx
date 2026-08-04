import { motion, AnimatePresence } from "framer-motion";
import { X, Cpu, Layers, ShieldCheck, Sparkles, Terminal } from "lucide-react";

export default function ArchitectureModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-lg"
      >
        <motion.div
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          className="relative w-full max-w-3xl max-h-[85vh] rounded-3xl bg-gray-950 border border-cyan-500/40 shadow-2xl p-6 sm:p-8 overflow-y-auto font-mono text-xs text-gray-300"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-gray-800 mb-6">
            <div className="flex items-center gap-3 text-cyan-400">
              <Cpu size={22} />
              <div>
                <h2 className="text-base font-bold tracking-wider text-white">HOW THIS SITE WAS BUILT</h2>
                <p className="text-[10px] text-gray-400">ARCHITECTURAL SPECIFICATION & SYSTEM DESIGN</p>
              </div>
            </div>
            <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-800 text-gray-400 hover:text-white">
              <X size={20} />
            </button>
          </div>

          {/* Architecture Sections */}
          <div className="space-y-6 text-left">
            {/* Core Stack */}
            <div className="p-4 rounded-2xl bg-black/60 border border-indigo-500/30">
              <h3 className="font-bold text-indigo-400 flex items-center gap-2 mb-2">
                <Layers size={16} /> 1. CORE APPLICATION ENGINE
              </h3>
              <p className="text-gray-400 leading-relaxed">
                Built on <strong className="text-white">React 18 + Vite 6</strong> for instant HMR development and sub-8 second production chunk builds. State management is powered by custom hooks (`useTheme`, `useMadMode`, `useSupabaseData`).
              </p>
            </div>

            {/* Shaders & WebGL */}
            <div className="p-4 rounded-2xl bg-black/60 border border-cyan-500/30">
              <h3 className="font-bold text-cyan-400 flex items-center gap-2 mb-2">
                <Sparkles size={16} /> 2. THREE.JS & GRAPHICS ENGINE
              </h3>
              <p className="text-gray-400 leading-relaxed">
                MAD Mode graphics utilize <strong className="text-white">Three.js WebGL</strong> wireframe icosahedrons, high-speed particle trail physics, and custom canvas animation contexts optimized via requestAnimationFrame loops and low DPR scaling.
              </p>
            </div>

            {/* Gating & Security */}
            <div className="p-4 rounded-2xl bg-black/60 border border-emerald-500/30">
              <h3 className="font-bold text-emerald-400 flex items-center gap-2 mb-2">
                <ShieldCheck size={16} /> 3. ISOLATED EXPERIMENTAL GATING
              </h3>
              <p className="text-gray-400 leading-relaxed">
                Experimental diagnostic tools are completely gated behind the <strong className="text-white">MAD Mode state machine</strong>. Standard visitors experience a zero-overhead, ultra-fast portfolio layout while engineers can unlock full HUD diagnostics.
              </p>
            </div>

            {/* CLI Command Trigger */}
            <div className="p-3 rounded-xl bg-cyan-950/40 border border-cyan-500/40 text-cyan-300 flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Terminal size={14} /> Type <code className="text-yellow-400 font-bold">architecture</code> in CLI to open
              </span>
              <span className="text-[10px] text-gray-400">REVEALED IN MAD MODE</span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
