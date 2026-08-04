import { useEffect } from "react";
import { useMadMode } from "../../hooks/useMadMode";

export default function ConsoleEasterEgg() {
  const { isMadMode } = useMadMode();

  useEffect(() => {
    if (typeof window === "undefined" || !isMadMode) return;

    const asciiArt = `
  ██████╗ ██╗   ██╗███╗   ██╗██████╗ ██╗██████╗ 
  ██╔══██╗██║   ██║████╗  ██║██╔══██╗██║██╔══██╗
  ██████╔╝██║   ██║██╔██╗ ██║██████╔╝██║██║  ██║
  ██╔═══╝ ██║   ██║██║╚██╗██║██╔══██╗██║██║  ██║
  ██║     ╚██████╔╝██║ ╚████║██║  ██║██║██████╔╝
  ╚═╝      ╚═════╝ ╚═╝  ╚═══╝╚═╝  ╚═╝╚═╝╚═════╝ 
    `;

    console.clear();
    console.log(
      `%c${asciiArt}`,
      "color: #00ffcc; font-family: monospace; font-weight: bold; font-size: 11px;"
    );

    console.log(
      "%c🚀 SYSTEM OVERDRIVE: MAD MODE ENGAGED // RECRUITER EASTER EGG ACTIVE",
      "color: #38bdf8; font-size: 13px; font-weight: bold; background: #0f172a; padding: 6px 12px; border-radius: 6px;"
    );

    console.log(
      "%c👋 Hey fellow Engineer / Recruiter! Since you opened DevTools, you have great taste.\nLooking for a High-Performance Full-Stack, WebGL, & AI Architect?\n\n📧 Email Junaid Directly: junaid.muqdho@gmail.com\n🐙 GitHub: https://github.com/MugdhoandMuntaha\n💼 Portfolio: https://shah-md-al-junaid.vercel.app/",
      "color: #f43f5e; font-size: 12px; font-weight: bold; line-height: 1.6;"
    );
  }, [isMadMode]);

  return null;
}
