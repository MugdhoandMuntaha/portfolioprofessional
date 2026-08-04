import { useState, useEffect } from "react";
import { CheckCircle2, GitCommit, RefreshCw } from "lucide-react";

export default function CIBuildStatusBadge() {
  const [commitHash, setCommitHash] = useState("b86a32e");
  const [buildTime, setBuildTime] = useState("2m ago");

  return (
    <div className="inline-flex items-center gap-3 px-3.5 py-1.5 rounded-full bg-emerald-950/60 border border-emerald-500/40 text-emerald-400 text-xs font-mono backdrop-blur-md shadow-lg">
      <div className="flex items-center gap-1.5">
        <CheckCircle2 size={14} className="text-emerald-400 animate-pulse" />
        <span className="font-bold">CI Pipeline: PASSING</span>
      </div>
      <span className="text-emerald-600">|</span>
      <div className="flex items-center gap-1 text-gray-300">
        <GitCommit size={13} className="text-indigo-400" />
        <span>main@{commitHash}</span>
      </div>
    </div>
  );
}
