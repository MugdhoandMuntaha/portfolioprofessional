import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ClickParticleExplosion() {
  const [bursts, setBursts] = useState([]);

  useEffect(() => {
    let burstId = 0;
    const handleClick = (e) => {
      const target = e.target;
      if (
        target.tagName === "BUTTON" ||
        target.tagName === "A" ||
        target.closest("button") ||
        target.closest("a")
      ) {
        const x = e.clientX;
        const y = e.clientY;
        const newParticles = Array.from({ length: 12 }, (_, i) => ({
          id: `${burstId}-${i}`,
          x,
          y,
          dx: (Math.random() - 0.5) * 80,
          dy: (Math.random() - 0.5) * 80,
          color: ["#06b6d4", "#a855f7", "#10b981", "#f59e0b", "#ef4444"][Math.floor(Math.random() * 5)],
        }));
        burstId++;
        setBursts((prev) => [...prev, ...newParticles]);
        setTimeout(() => {
          setBursts((prev) => prev.filter((p) => !newParticles.includes(p)));
        }, 600);
      }
    };

    window.addEventListener("click", handleClick, { passive: true });
    return () => window.removeEventListener("click", handleClick);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999]">
      <AnimatePresence>
        {bursts.map((p) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 1, scale: 1, x: p.x, y: p.y }}
            animate={{ opacity: 0, scale: 0.2, x: p.x + p.dx, y: p.y + p.dy }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="absolute w-2 h-2 rounded-full shadow-sm"
            style={{ backgroundColor: p.color }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
