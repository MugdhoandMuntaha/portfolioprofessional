import { useState, useEffect } from "react";
import { useMadMode } from "../../hooks/useMadMode";
import RpmGauge from "./RpmGauge";
import GearShiftIndicator from "./GearShiftIndicator";
import ParallaxGarageBackground from "./ParallaxGarageBackground";
import LiveDemoSandbox from "./LiveDemoSandbox";
import ArchitectureModal from "./ArchitectureModal";
import HeadlightToggle from "./HeadlightToggle";
import SpotlightCursor from "./ux/SpotlightCursor";
import SoundReactiveVisualizer from "./ux/SoundReactiveVisualizer";
import WeatherHeroEffect from "./data/WeatherHeroEffect";
import SreUptimeMonitor from "./data/SreUptimeMonitor";
import RpgSkillTree from "./story/RpgSkillTree";
import TuringMachineSim from "./cs/TuringMachineSim";
import MatrixRainRoute from "./cs/MatrixRainRoute";
import { Cpu, MonitorPlay, Binary, Terminal } from "lucide-react";

export default function MadModeOverlay() {
  const { isMadMode } = useMadMode();
  const [isArchOpen, setIsArchOpen] = useState(false);
  const [isSandboxOpen, setIsSandboxOpen] = useState(false);
  const [isMatrixOpen, setIsMatrixOpen] = useState(false);

  useEffect(() => {
    const handleArch = () => setIsArchOpen(true);
    const handleSandbox = () => setIsSandboxOpen(true);
    const handleMatrix = () => setIsMatrixOpen(true);

    window.addEventListener("open-architecture-modal", handleArch);
    window.addEventListener("open-live-sandbox", handleSandbox);
    window.addEventListener("open-matrix", handleMatrix);

    return () => {
      window.removeEventListener("open-architecture-modal", handleArch);
      window.removeEventListener("open-live-sandbox", handleSandbox);
      window.removeEventListener("open-matrix", handleMatrix);
    };
  }, []);

  if (!isMadMode) return null;

  return (
    <>
      <SpotlightCursor />
      <ParallaxGarageBackground />
      <RpmGauge />
      <GearShiftIndicator />

      {/* Floating MAD Mode Action Bar (Top Right) */}
      <div className="fixed top-24 right-6 z-40 flex flex-wrap items-center justify-end gap-2">
        <WeatherHeroEffect />
        <SoundReactiveVisualizer />
        <HeadlightToggle />

        <button
          onClick={() => setIsSandboxOpen(true)}
          className="p-2 rounded-full bg-black/80 border border-cyan-500/40 text-cyan-400 hover:text-white hover:border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all flex items-center gap-1.5 px-3 font-mono text-xs"
          title="Open Live Sandbox Demo"
        >
          <MonitorPlay size={14} className="text-emerald-400" />
          <span className="hidden sm:inline">SANDBOX</span>
        </button>

        <button
          onClick={() => setIsMatrixOpen(true)}
          className="p-2 rounded-full bg-black/80 border border-green-500/40 text-green-400 hover:text-white hover:border-green-400 shadow-[0_0_15px_rgba(34,197,94,0.3)] transition-all flex items-center gap-1.5 px-3 font-mono text-xs"
          title="Trigger Matrix Mode"
        >
          <Binary size={14} className="text-green-400" />
          <span className="hidden sm:inline">MATRIX</span>
        </button>

        <button
          onClick={() => setIsArchOpen(true)}
          className="p-2 rounded-full bg-black/80 border border-purple-500/40 text-purple-400 hover:text-white hover:border-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.3)] transition-all flex items-center gap-1.5 px-3 font-mono text-xs"
          title="View Site Architecture & Design"
        >
          <Cpu size={14} className="text-indigo-400" />
          <span className="hidden sm:inline font-mono">ARCH</span>
        </button>
      </div>

      <LiveDemoSandbox isOpen={isSandboxOpen} onClose={() => setIsSandboxOpen(false)} />
      <ArchitectureModal isOpen={isArchOpen} onClose={() => setIsArchOpen(false)} />
      <MatrixRainRoute isOpen={isMatrixOpen} onClose={() => setIsMatrixOpen(false)} />
    </>
  );
}
