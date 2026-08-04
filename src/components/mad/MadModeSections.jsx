import { useMadMode } from "../../hooks/useMadMode";
import SreUptimeMonitor from "./data/SreUptimeMonitor";
import RpgSkillTree from "./story/RpgSkillTree";
import TuringMachineSim from "./cs/TuringMachineSim";

export default function MadModeSections() {
  const { isMadMode } = useMadMode();

  if (!isMadMode) return null;

  return (
    <section className="relative z-10 max-w-5xl mx-auto px-4 py-8 space-y-8">
      <SreUptimeMonitor />
      <RpgSkillTree />
      <TuringMachineSim />
    </section>
  );
}
