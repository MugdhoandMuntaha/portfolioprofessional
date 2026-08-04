import { useState } from "react";
import { Code, Check, Copy } from "lucide-react";
import { usePersonalInfo } from "../../hooks/useSupabaseData";

export default function ResumeAPIInspector() {
  const { data: personal } = usePersonalInfo();
  const [copied, setCopied] = useState(false);

  const payload = {
    endpoint: "/api/v1/resume",
    status: 200,
    developer: {
      name: personal?.name || "Shah Md Al Junaid",
      role: "Machine Learning Engineer & Full Stack Architect",
      email: personal?.email || "junaid.muqdho@gmail.com",
      location: "Dhaka, Bangladesh",
      skills: ["PyTorch", "React 19", "Three.js", "Node.js", "Supabase", "Docker"],
      github: "https://github.com/MugdhoandMuntaha",
    },
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="my-8 p-5 rounded-3xl bg-gray-950 border border-emerald-500/30 text-white font-mono shadow-2xl backdrop-blur-md">
      <div className="flex items-center justify-between border-b border-gray-800 pb-3 mb-4">
        <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
          <Code size={18} className="text-emerald-400" />
          <span>RESUME AS AN API INSPECTOR (GET /api/v1/resume) [MAD MODE]</span>
        </div>
        <button
          onClick={handleCopy}
          className="px-3 py-1 bg-emerald-950 hover:bg-emerald-900 border border-emerald-500/40 rounded-lg text-xs font-bold text-emerald-400 flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
          <span>{copied ? "Copied JSON!" : "Copy JSON"}</span>
        </button>
      </div>

      <pre className="p-4 bg-black/60 rounded-2xl border border-gray-800 text-xs text-emerald-300 overflow-x-auto leading-relaxed">
        {JSON.stringify(payload, null, 2)}
      </pre>
    </div>
  );
}
