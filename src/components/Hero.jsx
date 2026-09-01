import { useState, useEffect, useCallback, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ExternalLink, Sparkles, Gauge, Zap } from "lucide-react";
import Button from "./ui/Button";
import { SectionSkeleton } from "./ui/LoadingSkeleton";
import { usePersonalInfo, useHeroSubtitles } from "../hooks/useSupabaseData";
import SakuraRain from "./ui/SakuraRain";
import { useTheme } from "../hooks/useTheme";
import { useMadMode } from "../hooks/useMadMode";
import ThreeHeroScene from "./ui/ThreeHeroScene";
import CIBuildStatusBadge from "./ui/CIBuildStatusBadge";
import LiveCodingFeed from "./mad/LiveCodingFeed";
import HeroTypingIndicator from "./mad/cs/HeroTypingIndicator";
import HeroLoadBalancer from "./mad/cs/HeroLoadBalancer";

function useTypingAnimation(words, typingSpeed = 100, deletingSpeed = 60, pauseTime = 2000) {
  const [displayText, setDisplayText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const tick = useCallback(() => {
    if (!words || words.length === 0) return;
    const currentWord = words[wordIndex];

    if (!isDeleting) {
      setDisplayText(currentWord.substring(0, displayText.length + 1));
      if (displayText === currentWord) {
        setTimeout(() => setIsDeleting(true), pauseTime);
        return;
      }
    } else {
      setDisplayText(currentWord.substring(0, displayText.length - 1));
      if (displayText === "") {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      }
    }
  }, [displayText, isDeleting, wordIndex, words, pauseTime]);

  useEffect(() => {
    if (!words || words.length === 0) return;
    const speed = isDeleting ? deletingSpeed : typingSpeed;
    const timer = setTimeout(tick, speed);
    return () => clearTimeout(timer);
  }, [tick, isDeleting, typingSpeed, deletingSpeed, words]);

  return displayText;
}

function FloatingShapes() {
  const shapes = [
    { size: 300, x: "10%", y: "20%", delay: 0, color: "from-indigo-500/20 to-violet-500/20" },
    { size: 200, x: "70%", y: "60%", delay: 2, color: "from-violet-500/15 to-pink-500/15" },
    { size: 150, x: "80%", y: "10%", delay: 4, color: "from-cyan-500/15 to-indigo-500/15" },
    { size: 100, x: "20%", y: "70%", delay: 1, color: "from-pink-500/10 to-orange-500/10" },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {shapes.map((shape, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full bg-gradient-to-br ${shape.color} blur-3xl`}
          style={{ width: shape.size, height: shape.size, left: shape.x, top: shape.y }}
          animate={{ y: [0, -30, 0], x: [0, 15, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 8, delay: shape.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

function ParticleField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animationId;
    let particles = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const count = Math.min(Math.floor((canvas.width * canvas.height) / 15000), 80);
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 1.5 + 0.5,
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const isDark = document.documentElement.classList.contains("dark");
      const dotColor = isDark ? "rgba(99,102,241,0.35)" : "rgba(99,102,241,0.2)";
      const lineColor = isDark ? "rgba(99,102,241,0.08)" : "rgba(99,102,241,0.05)";

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = dotColor;
        ctx.fill();
      });

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = lineColor;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      animationId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  );
}

function GridPattern() {
  return (
    <div className="absolute inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.05]">
      <svg width="100%" height="100%">
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" className="text-gray-900 dark:text-white" />
      </svg>
    </div>
  );
}

export default function Hero() {
  const { theme } = useTheme();
  const { isMadMode } = useMadMode();
  const { data: personal, loading: pLoading } = usePersonalInfo();
  const { subtitles, loading: sLoading } = useHeroSubtitles();

  const fallbackSubtitles = subtitles.length > 0 ? subtitles : ["Developer"];
  const typedText = useTypingAnimation(fallbackSubtitles);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const y = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      aria-label="Hero introduction"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-gray-50 dark:bg-gray-950 pt-28 sm:pt-32 pb-16"
    >
      {/* BMW M5 Cinematic Full-Bleed Background Image */}
      {theme === "bmw" && (
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center transform scale-105 transition-transform duration-1000"
            style={{ backgroundImage: "url('/images/bmw_m5.jpg')" }}
          />
          {/* Dark Overlay vignette gradient for 100% text readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/75 to-gray-950/50" />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-950/80 via-transparent to-gray-950/80" />
        </div>
      )}

      <FloatingShapes />
      <ParticleField />
      <GridPattern />
      <SakuraRain />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-gray-50 dark:to-gray-950 pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {pLoading || sLoading ? (
          <SectionSkeleton type="hero" />
        ) : (
          <>
            {/* Header Pill */}
            {isMadMode ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mb-8 flex justify-center"
              >
                <CIBuildStatusBadge />
              </motion.div>
            ) : theme === "bmw" ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/80 backdrop-blur-md border border-cyan-500/40 text-cyan-400 text-sm font-medium mb-8 shadow-[0_0_20px_rgba(0,153,255,0.4)]"
              >
                <div className="flex gap-1">
                  <span className="w-2 h-4 bg-[#0099ff] -skew-x-[20deg] rounded-xs" />
                  <span className="w-2 h-4 bg-[#003399] -skew-x-[20deg] rounded-xs" />
                  <span className="w-2 h-4 bg-[#ff0000] -skew-x-[20deg] rounded-xs" />
                </div>
                <span className="font-mono font-bold tracking-widest text-white italic">
                  BMW M5 COMPETITION V8 TWINTURBO
                </span>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-100 dark:border-indigo-500/20 text-indigo-600 dark:text-indigo-400 text-sm font-medium mb-8"
              >
                <Sparkles size={14} />
                Available for opportunities
              </motion.div>
            )}

            {/* Primary Portrait Photo for User Identity & Google Snippet Indexing */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="relative mx-auto mb-6 w-28 h-28 sm:w-32 sm:h-32 group"
            >
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-indigo-500 via-violet-500 to-pink-500 blur-md opacity-70 group-hover:opacity-100 transition-opacity animate-pulse" />
              <img
                src="/images/junaid.png"
                alt="Shah Md Al Junaid (Mugdho)"
                width="128"
                height="128"
                className="relative w-full h-full rounded-full object-cover border-4 border-white dark:border-gray-900 shadow-2xl transition-transform duration-300 group-hover:scale-105"
              />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-heading text-gray-900 dark:text-white mb-6 tracking-tight drop-shadow-lg"
            >
              Hi, I'm{" "}
              <span className="bg-gradient-to-r from-indigo-500 via-violet-500 to-purple-500 bg-clip-text text-transparent">
                {personal?.name || "Developer"}
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-xl sm:text-2xl md:text-3xl text-gray-600 dark:text-gray-300 mb-4 h-10 flex items-center justify-center font-heading drop-shadow-md"
            >
              <span>{typedText}</span>
              <span className="ml-0.5 w-[3px] h-8 bg-indigo-500 animate-[blink_1s_infinite]" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="text-base sm:text-lg text-gray-500 dark:text-gray-300 max-w-xl mx-auto mb-8 drop-shadow-sm"
            >
              {personal?.tagline || ""}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Button onClick={() => scrollTo("projects")} variant="primary" size="lg" icon={ExternalLink} iconPosition="right">
                View Projects
              </Button>
              <Button onClick={() => scrollTo("contact")} variant="outline" size="lg">
                Contact Me
              </Button>
            </motion.div>

            {isMadMode && (
              <div className="mb-12 space-y-6">
                <ThreeHeroScene />
                <LiveCodingFeed />
              </div>
            )}
          </>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="mt-8 sm:mt-12 flex justify-center"
        >
          <motion.button
            onClick={() => scrollTo("about")}
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="p-2 rounded-full text-gray-400 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors cursor-pointer"
            aria-label="Scroll to about section"
          >
            <ArrowDown size={24} />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
