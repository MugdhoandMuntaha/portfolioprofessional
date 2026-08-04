import { useEffect, useRef } from "react";
import { useTheme } from "../../hooks/useTheme";

export default function FireCanvas({ className = "" }) {
  const { theme } = useTheme();
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    let animationFrameId;
    let isVisible = false;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let width = 0;
    let height = 0;

    let items = [];
    let sparks = [];

    const initDimensions = () => {
      if (!canvas.parentElement) return;
      const parent = canvas.parentElement;
      width = parent.offsetWidth;
      height = parent.offsetHeight;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);

      const count = Math.min(Math.floor(width / 22), 32);

      if (theme === "bmw") {
        // BMW Motorsport High-Speed Highway Laser Trails (Cyan, Navy, Red)
        items = Array.from({ length: 45 }).map(() => ({
          x: Math.random() * width,
          y: Math.random() * height,
          length: Math.random() * 45 + 15,
          speedX: Math.random() * 6 + 3,
          color: ["#0099ff", "#003399", "#ff0000", "#38bdf8"][
            Math.floor(Math.random() * 4)
          ],
        }));
      } else if (theme === "sakura") {
        // Sakura Floating Petals
        items = Array.from({ length: 30 }).map(() => ({
          x: Math.random() * width,
          y: Math.random() * height,
          size: Math.random() * 6 + 3,
          speedY: Math.random() * 1.1 + 0.5,
          speedX: Math.random() * 1.2 - 0.6,
          angle: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.04,
          color: ["#f43f5e", "#f472b6", "#fda4af"][
            Math.floor(Math.random() * 3)
          ],
        }));
      } else if (theme === "indigo") {
        // Winter Cold Blizzard Snowflakes
        items = Array.from({ length: 35 }).map(() => ({
          x: Math.random() * width,
          y: Math.random() * height,
          size: Math.random() * 3 + 1,
          speedY: Math.random() * 1.6 + 0.6,
          speedX: (Math.random() - 0.5) * 1,
          color: ["#ffffff", "#e0f2fe", "#38bdf8"][
            Math.floor(Math.random() * 3)
          ],
        }));
      } else if (theme === "emerald") {
        // Emerald Mint Glowing Fireflies
        items = Array.from({ length: 28 }).map(() => ({
          x: Math.random() * width,
          y: Math.random() * height,
          size: Math.random() * 4 + 2,
          speedY: (Math.random() - 0.5) * 0.6,
          speedX: (Math.random() - 0.5) * 0.9,
          color: ["#10b981", "#34d399", "#6ee7b7"][
            Math.floor(Math.random() * 3)
          ],
        }));
      } else if (theme === "cyber") {
        // Midnight Cyber Laser Streams
        items = Array.from({ length: 35 }).map(() => ({
          x: Math.random() * width,
          y: Math.random() * height,
          length: Math.random() * 20 + 8,
          speedY: Math.random() * 3.5 + 1.8,
          color: ["#06b6d4", "#d946ef", "#3b82f6"][
            Math.floor(Math.random() * 3)
          ],
        }));
      } else {
        // Warm Fire Plumes & Embers
        items = Array.from({ length: count }).map((_, i) => ({
          x: (i * width) / count + (Math.random() * 12 - 6),
          height: Math.random() * (height * 0.65) + height * 0.3,
          speed: Math.random() * 0.05 + 0.025,
          offset: Math.random() * Math.PI * 2,
          width: Math.random() * 32 + 20,
        }));

        sparks = Array.from({ length: 20 }).map(() => ({
          x: Math.random() * width,
          y: height - Math.random() * 25,
          size: Math.random() * 2.5 + 1,
          vy: Math.random() * 2 + 1,
          vx: (Math.random() - 0.5) * 1.2,
          alpha: Math.random() * 0.8 + 0.2,
          color: ["#ffffff", "#fef08a", "#f97316", "#ef4444"][
            Math.floor(Math.random() * 4)
          ],
        }));
      }
    };

    initDimensions();
    const handleResize = () => initDimensions();
    window.addEventListener("resize", handleResize, { passive: true });

    let lastTime = performance.now();
    let time = 0;

    const render = (currentTime) => {
      if (!isVisible) return;

      const delta = (currentTime - lastTime) * 0.001;
      lastTime = currentTime;
      time += Math.min(delta, 0.05) * 1.2;

      ctx.globalCompositeOperation = "source-over";

      if (theme === "bmw") {
        ctx.fillStyle = "#040508";
        ctx.fillRect(0, 0, width, height);

        for (let i = 0; i < items.length; i++) {
          const l = items[i];
          l.x += l.speedX;

          if (l.x > width) {
            l.x = -l.length;
            l.y = Math.random() * height;
          }

          const grad = ctx.createLinearGradient(l.x, l.y, l.x + l.length, l.y);
          grad.addColorStop(0, "rgba(0,0,0,0)");
          grad.addColorStop(1, l.color);

          ctx.strokeStyle = grad;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(l.x, l.y);
          ctx.lineTo(l.x + l.length, l.y);
          ctx.stroke();
        }
      } else if (theme === "sakura") {
        ctx.fillStyle = "#1a050f";
        ctx.fillRect(0, 0, width, height);

        for (let i = 0; i < items.length; i++) {
          const p = items[i];
          p.y += p.speedY;
          p.x += p.speedX + Math.sin(time + p.y * 0.01) * 0.6;
          p.angle += p.spin;

          if (p.y > height) {
            p.y = -10;
            p.x = Math.random() * width;
          }

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.angle);
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.5, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      } else if (theme === "indigo") {
        ctx.fillStyle = "#030712";
        ctx.fillRect(0, 0, width, height);

        for (let i = 0; i < items.length; i++) {
          const s = items[i];
          s.y += s.speedY;
          s.x += s.speedX + Math.sin(time * 0.8 + s.y * 0.02) * 0.4;

          if (s.y > height) {
            s.y = -10;
            s.x = Math.random() * width;
          }

          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
          ctx.fillStyle = s.color;
          ctx.fill();
        }
      } else if (theme === "emerald") {
        ctx.fillStyle = "#022c22";
        ctx.fillRect(0, 0, width, height);

        for (let i = 0; i < items.length; i++) {
          const f = items[i];
          f.y += f.speedY;
          f.x += f.speedX;

          if (f.x < 0) f.x = width;
          if (f.x > width) f.x = 0;
          if (f.y < 0) f.y = height;
          if (f.y > height) f.y = 0;

          ctx.beginPath();
          ctx.arc(f.x, f.y, f.size, 0, Math.PI * 2);
          ctx.fillStyle = f.color;
          ctx.globalAlpha = Math.abs(Math.sin(time * 1.5 + f.x)) * 0.7 + 0.3;
          ctx.fill();
          ctx.globalAlpha = 1;
        }
      } else if (theme === "cyber") {
        ctx.fillStyle = "#030712";
        ctx.fillRect(0, 0, width, height);

        for (let i = 0; i < items.length; i++) {
          const l = items[i];
          l.y += l.speedY;

          if (l.y > height) {
            l.y = -l.length;
            l.x = Math.random() * width;
          }

          const grad = ctx.createLinearGradient(l.x, l.y, l.x, l.y + l.length);
          grad.addColorStop(0, "rgba(0,0,0,0)");
          grad.addColorStop(1, l.color);

          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(l.x, l.y);
          ctx.lineTo(l.x + l.length, l.y);
          ctx.stroke();
        }
      } else {
        // Warm Fire Inferno (Additive Blending)
        ctx.fillStyle = "#050201";
        ctx.fillRect(0, 0, width, height);

        ctx.globalCompositeOperation = "lighter";

        for (let i = 0; i < items.length; i++) {
          const f = items[i];
          const h =
            f.height +
            Math.sin(time * f.speed * 18 + f.offset) * 18 +
            Math.cos(time * 0.6 + f.x) * 12;

          const tipX = f.x + Math.sin(time * 1.5 + f.offset) * 15;
          const tipY = height - h;

          const grad = ctx.createLinearGradient(f.x, height, tipX, tipY);
          grad.addColorStop(0, "rgba(255, 140, 0, 0.95)");
          grad.addColorStop(0.4, "rgba(245, 158, 11, 0.8)");
          grad.addColorStop(0.75, "rgba(239, 68, 68, 0.4)");
          grad.addColorStop(1, "rgba(50, 0, 0, 0)");

          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.moveTo(f.x - f.width / 2, height);
          ctx.quadraticCurveTo(
            f.x - f.width / 3 + Math.cos(time + f.offset) * 8,
            height - h * 0.55,
            tipX,
            tipY
          );
          ctx.quadraticCurveTo(
            f.x + f.width / 3 + Math.sin(time + f.offset) * 8,
            height - h * 0.55,
            f.x + f.width / 2,
            height
          );
          ctx.closePath();
          ctx.fill();
        }

        // Sparks
        for (let i = 0; i < sparks.length; i++) {
          const e = sparks[i];
          e.y -= e.vy;
          e.x += e.vx + Math.sin(time * 1.5 + e.y * 0.03) * 0.7;
          e.alpha -= 0.009;

          if (e.y < 0 || e.alpha <= 0) {
            e.y = height + Math.random() * 15;
            e.x = Math.random() * width;
            e.alpha = Math.random() * 0.8 + 0.2;
          }

          ctx.beginPath();
          ctx.arc(e.x, e.y, e.size, 0, Math.PI * 2);
          ctx.fillStyle = e.color;
          ctx.globalAlpha = Math.max(0, e.alpha);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        isVisible = entry.isIntersecting;
        if (isVisible) {
          lastTime = performance.now();
          cancelAnimationFrame(animationFrameId);
          animationFrameId = requestAnimationFrame(render);
        } else {
          cancelAnimationFrame(animationFrameId);
        }
      },
      { threshold: 0.05 }
    );

    if (canvas.parentElement) {
      observer.observe(canvas.parentElement);
    }

    return () => {
      window.removeEventListener("resize", handleResize);
      observer.disconnect();
      cancelAnimationFrame(animationFrameId);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none w-full h-full ${className}`}
    />
  );
}
