import { useState, useEffect } from "react";
import { Clock, Flame } from "lucide-react";

export default function PomodoroBadge() {
  const [timeLeft, setTimeLeft] = useState(720); // 12 minutes in seconds

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 1500));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;
  const timeFormatted = `${mins}:${secs < 10 ? "0" : ""}${secs}`;

  return (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 border border-orange-500/40 text-orange-400 font-mono text-xs shadow-[0_0_15px_rgba(249,115,22,0.3)]">
      <Flame size={14} className="text-orange-500 animate-pulse" />
      <span className="font-bold">IN FOCUS SESSION</span>
      <span className="text-gray-400">|</span>
      <span className="text-white font-bold">{timeFormatted} LEFT</span>
    </div>
  );
}
