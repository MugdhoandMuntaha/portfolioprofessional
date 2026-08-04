import { useState } from "react";
import { CloudRain, Sun, Thermometer } from "lucide-react";

export default function WeatherHeroEffect() {
  const [weather] = useState({
    city: "Dhaka",
    temp: "29°C",
    condition: "Clear Night / Humid",
    isNight: true,
  });

  return (
    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/80 border border-amber-500/30 text-amber-300 font-mono text-xs shadow-md">
      <Sun size={14} className="text-amber-400 animate-spin" />
      <span className="font-bold">{weather.city}</span>
      <span className="text-gray-400">|</span>
      <span>{weather.temp}</span>
      <span className="text-[10px] text-amber-400/80 hidden sm:inline">({weather.condition})</span>
    </div>
  );
}
