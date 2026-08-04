import { useEffect, useState } from "react";

export default function ParallaxGarageBackground() {
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setOffsetY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 opacity-20 dark:opacity-30">
      {/* Background Layer 1: Slow Moving Technical Blueprint Grid */}
      <div
        className="absolute inset-0 transition-transform duration-75 ease-out"
        style={{ transform: `translateY(${offsetY * 0.1}px)` }}
      >
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="blueprintGrid" width="80" height="80" patternUnits="userSpaceOnUse">
              <path d="M 80 0 L 0 0 0 80" fill="none" stroke="rgba(6, 182, 212, 0.3)" strokeWidth="1" />
              <circle cx="40" cy="40" r="1.5" fill="rgba(6, 182, 212, 0.4)" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#blueprintGrid)" />
        </svg>
      </div>

      {/* Background Layer 2: Medium Moving Floating Blueprint Schematics & Gears */}
      <div
        className="absolute inset-0 transition-transform duration-75 ease-out flex justify-between px-12"
        style={{ transform: `translateY(${offsetY * 0.25}px)` }}
      >
        {/* Left Side: V8 Engine Schematic Silhouette */}
        <div className="mt-40 opacity-40">
          <svg width="220" height="220" viewBox="0 0 100 100" fill="none" stroke="currentColor" className="text-cyan-500">
            <circle cx="50" cy="50" r="45" strokeWidth="0.5" strokeDasharray="4 2" />
            <polygon points="50,15 85,80 15,80" strokeWidth="0.8" />
            <circle cx="50" cy="50" r="25" strokeWidth="0.5" />
            <line x1="10" y1="50" x2="90" y2="50" strokeWidth="0.5" />
            <line x1="50" y1="10" x2="50" y2="90" strokeWidth="0.5" />
          </svg>
        </div>

        {/* Right Side: Turbocharger Wheel Blueprint */}
        <div className="mt-96 opacity-40">
          <svg width="260" height="260" viewBox="0 0 100 100" fill="none" stroke="currentColor" className="text-purple-500">
            <circle cx="50" cy="50" r="40" strokeWidth="0.8" />
            <circle cx="50" cy="50" r="20" strokeWidth="0.5" strokeDasharray="2 2" />
            <path d="M50 10 Q65 35 50 50 Q35 65 50 90" strokeWidth="0.8" />
            <path d="M10 50 Q35 35 50 50 Q65 65 90 50" strokeWidth="0.8" />
          </svg>
        </div>
      </div>
    </div>
  );
}
