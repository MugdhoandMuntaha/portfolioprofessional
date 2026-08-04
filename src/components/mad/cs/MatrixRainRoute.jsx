import { useEffect, useRef } from "react";

export default function MatrixRainRoute({ isOpen, onClose }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const chars = "ShahMdAlJunaidMugdho0123456789COMPLIANCEOSTRAVELO";
    const fontSize = 14;
    const columns = Math.floor(canvas.width / fontSize);
    const drops = Array(columns).fill(1);

    let animId;
    const draw = () => {
      ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = "#0f0";
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => cancelAnimationFrame(animId);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      <div className="relative z-10 p-6 rounded-2xl bg-black/80 border border-green-500 text-green-400 font-mono text-center space-y-4">
        <h1 className="text-2xl font-bold tracking-widest animate-pulse">SYSTEM MATRIX UNLOCKED</h1>
        <p className="text-xs text-gray-300">Shah Md Al Junaid // Fullstack & ML Engineer</p>
        <button
          onClick={onClose}
          className="px-4 py-2 rounded-xl bg-green-500 text-black font-bold hover:bg-green-400 transition-colors text-xs"
        >
          EXIT MATRIX MODE
        </button>
      </div>
    </div>
  );
}
