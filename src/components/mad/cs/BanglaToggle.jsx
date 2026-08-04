import { useState } from "react";
import { Languages } from "lucide-react";

export default function BanglaToggle() {
  const [lang, setLang] = useState("EN");

  const toggleLang = () => {
    const nextLang = lang === "EN" ? "BN" : "EN";
    setLang(nextLang);
    window.dispatchEvent(new CustomEvent("lang-change", { detail: nextLang }));
  };

  return (
    <button
      onClick={toggleLang}
      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/80 border border-indigo-500/40 text-indigo-300 font-mono text-xs shadow-md hover:border-indigo-400"
      title="Toggle Culturally Adapted Language (BN / EN)"
    >
      <Languages size={14} className="text-indigo-400" />
      <span className="font-bold">{lang === "EN" ? "EN 🇺🇸" : "বাংলা 🇧🇩"}</span>
    </button>
  );
}
