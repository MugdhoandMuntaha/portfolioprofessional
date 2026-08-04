import { Code2, Github } from "lucide-react";

export default function ViewSourceRibbon() {
  return (
    <a
      href="https://github.com/MugdhoandMuntaha/portfolioprofessional"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 left-6 z-40 hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/80 border border-emerald-500/40 text-emerald-400 font-mono text-xs shadow-[0_0_15px_rgba(16,185,129,0.3)] hover:border-emerald-400 transition-all"
      title="View Portfolio Source Code on GitHub"
    >
      <Github size={14} />
      <span className="font-bold">VIEW SOURCE REPO</span>
      <Code2 size={12} className="text-gray-400" />
    </a>
  );
}
