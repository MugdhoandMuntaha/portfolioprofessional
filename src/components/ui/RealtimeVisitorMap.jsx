import { useState, useEffect } from "react";
import { Globe, Users, ShieldCheck } from "lucide-react";

export default function RealtimeVisitorMap() {
  const [activeCount, setActiveCount] = useState(12);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveCount((prev) => prev + (Math.random() > 0.5 ? 1 : -1));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const pings = [
    { city: "Dhaka, BD", top: "45%", left: "72%" },
    { city: "San Francisco, US", top: "35%", left: "22%" },
    { city: "London, UK", top: "28%", left: "48%" },
    { city: "Tokyo, JP", top: "38%", left: "82%" },
    { city: "Berlin, DE", top: "30%", left: "52%" },
  ];

  return (
    <div className="my-8 p-5 rounded-3xl bg-gray-900/90 border border-cyan-500/30 text-white font-mono shadow-2xl backdrop-blur-md">
      <div className="flex items-center justify-between border-b border-gray-800 pb-3 mb-4">
        <div className="flex items-center gap-2 text-cyan-400 font-bold text-sm">
          <Globe size={18} className="animate-spin-slow text-cyan-400" />
          <span>REAL-TIME GLOBAL TELEMETRY MAP [MAD MODE]</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-emerald-400 font-bold bg-emerald-950/80 px-2.5 py-1 rounded-full border border-emerald-500/40">
          <Users size={14} />
          <span>{activeCount} ACTIVE VISITORS</span>
        </div>
      </div>

      <div className="relative w-full h-48 bg-black/60 rounded-2xl border border-gray-800 overflow-hidden flex items-center justify-center">
        {/* World Grid Lines */}
        <div className="absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px] opacity-25" />

        {/* Live Visitor Map Pings */}
        {pings.map((p, idx) => (
          <div
            key={idx}
            className="absolute flex items-center gap-1.5"
            style={{ top: p.top, left: p.left }}
          >
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500" />
            </span>
            <span className="text-[10px] text-cyan-300 font-semibold bg-black/80 px-1.5 py-0.5 rounded border border-cyan-500/30">
              {p.city}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
