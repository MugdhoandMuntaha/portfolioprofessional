import { useEffect, useRef } from "react";
import { useTheme } from "../../hooks/useTheme";

export default function SakuraRain() {
  const { theme } = useTheme();
  const canvasRef = useRef(null);

  useEffect(() => {
    if (theme !== "sakura") return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animationFrameId;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let width = 0;
    let height = 0;

    let petals = [];

    const initDimensions = () => {
      if (!canvas.parentElement) return;
      const parent = canvas.parentElement;
      width = parent.offsetWidth;
      height = parent.offsetHeight;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);

      // Create 40 falling cherry blossom petals & flowers inside section
      petals = Array.from({ length: 40 }).map(() => ({
        x: Math.random() * width,
        y: Math.random() * height - height,
        size: Math.random() * 9 + 6,
        speedY: Math.random() * 1.5 + 0.8,
        speedX: Math.random() * 1.2 - 0.6,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.03,
        opacity: Math.random() * 0.7 + 0.3,
        isFlower: Math.random() < 0.3,
        color: ["#f43f5e", "#f472b6", "#fda4af", "#ffe4e6", "#fb7185"][
          Math.floor(Math.random() * 5)
        ],
      }));
    };

    initDimensions();

    const handleResize = () => initDimensions();
    window.addEventListener("resize", handleResize, { passive: true });

    let time = 0;

    const drawPetal = (ctx, p) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.globalAlpha = p.opacity;

      if (p.isFlower) {
        // Draw 5-petal Sakura Cherry Blossom Flower
        ctx.fillStyle = p.color;
        for (let i = 0; i < 5; i++) {
          ctx.rotate((Math.PI * 2) / 5);
          ctx.beginPath();
          ctx.ellipse(0, p.size * 0.6, p.size * 0.35, p.size * 0.7, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        // Yellow pistil center
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.25, 0, Math.PI * 2);
        ctx.fillStyle = "#fde047";
        ctx.fill();
      } else {
        // Curved Petal
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.bezierCurveTo(
          p.size * 0.8,
          -p.size * 0.5,
          p.size * 0.8,
          p.size * 0.5,
          0,
          p.size
        );
        ctx.bezierCurveTo(
          -p.size * 0.8,
          p.size * 0.5,
          -p.size * 0.8,
          -p.size * 0.5,
          0,
          -p.size
        );
        ctx.fill();
      }

      ctx.restore();
    };

    const render = () => {
      time += 0.03;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(time + p.y * 0.008) * 0.9;
        p.angle += p.spin;

        if (p.y > height + 20) {
          p.y = -20;
          p.x = Math.random() * width;
        }

        drawPetal(ctx, p);
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [theme]);

  if (theme !== "sakura") return null;

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-10 w-full h-full"
    />
  );
}
