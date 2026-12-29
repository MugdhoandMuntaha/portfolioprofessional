import { useState, useEffect, useCallback, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Play } from "lucide-react";
import { usePersonalInfo, useHeroSubtitles } from "../hooks/useSupabaseData";
import { useMadMode } from "../hooks/useMadMode";
import GleamyButton from "./ui/GleamyButton";
import ThreeHeroScene from "./ui/ThreeHeroScene";
import LiveCodingFeed from "./mad/LiveCodingFeed";
import CIBuildStatusBadge from "./ui/CIBuildStatusBadge";

const MARQUEE_LIGHT_WORDS = [
  "AI & ML",
  "Full-Stack",
  "UI/UX",
  "Cloud Systems",
  "Cybersecurity",
  "Research",
];

const MARQUEE_DARK_WORDS = [
  "Creative Engineering",
  "Machine Learning",
  "React & Node",
  "FastAPI",
  "Computer Vision",
  "BAUST CSE",
];

function useTypingAnimation(words, typingSpeed = 95, deletingSpeed = 55, pauseTime = 2000) {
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

function MarqueeItems({ words, darkText = false }) {
  const repeated = [...words, ...words, ...words, ...words];
  return (
    <div className="flex items-center shrink-0">
      {repeated.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-flex items-center shrink-0">
          <span
            className={`font-label text-xl sm:text-2xl lg:text-[30px] font-normal uppercase tracking-[0.04em] whitespace-nowrap px-7 sm:px-10 ${
              darkText ? "text-[#212121]" : "text-white"
            }`}
          >
            {word}
          </span>
          <span
            aria-hidden="true"
            className="inline-block w-3.5 h-3.5 rounded-full bg-[#ff7e21] shrink-0"
          />
        </span>
      ))}
    </div>
  );
}

export default function Hero() {
  const { isMadMode } = useMadMode();
  const { data: personal } = usePersonalInfo();
  const { subtitles } = useHeroSubtitles();
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const watermarkY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const watermarkOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  const typedText = useTypingAnimation(
    subtitles.length > 0 ? subtitles : ["Machine Learning Engineer"]
  );

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 64;
      const y = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <section
      ref={heroRef}
      id="hero"
      aria-label="Hero introduction"
      className="gleamy-grain relative min-h-screen w-full overflow-hidden bg-[#fafafa] dark:bg-black text-gray-950 dark:text-white flex flex-col justify-center pt-28 pb-36 lg:pb-28"
    >
      {/* Ambient Radial Ellipse Glow (matching Figma Ellipse 2) */}
      <div className="absolute inset-0 gleamy-radial-glow pointer-events-none" />

      {/* ===== SIGNATURE CROSSING DIAGONAL MARQUEE RIBBONS (Figma Strap2 & Strap1) ===== */}

      {/* Light Ribbon (#FAFAFA) crossing right diagonal, clear of logo & H1 at all desktop widths */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none hidden md:block absolute left-[calc(100%-60px)] xl:left-[calc(100%-70px)] 2xl:left-[calc(100%-260px)] -translate-x-1/2 top-[34%] w-[1600px] lg:w-[1900px] rotate-[43deg] z-[5] origin-center"
      >
        <div className="w-full overflow-hidden bg-[#fafafa] border-y border-black/10 py-3.5 lg:py-4.5 shadow-2xl">
          <div className="animate-marquee-left">
            <MarqueeItems words={MARQUEE_LIGHT_WORDS} darkText />
          </div>
        </div>
      </div>

      {/* Dark Ribbon (#212121) crossing lower edge on tablet/desktop (hidden on small phones so floating controls breathe) */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none hidden sm:block absolute left-1/2 -translate-x-1/2 -bottom-[36px] lg:-bottom-[30px] w-[1800px] lg:w-[2400px] -rotate-[5deg] z-[8] origin-center"
      >
        <div className="w-full overflow-hidden bg-[#212121] border-y-[4px] border-white/10 py-3 sm:py-3.5 lg:py-4 shadow-2xl">
          <div className="animate-marquee-right">
            <MarqueeItems words={MARQUEE_DARK_WORDS} />
          </div>
        </div>
      </div>

      {/* ===== MAIN EDITORIAL TYPOGRAPHIC HERO CONTENT ===== */}
      <div className="relative z-20 max-w-[1440px] w-full mx-auto px-6 sm:px-10 lg:pl-[180px] lg:pr-16 pb-20 sm:pb-24">
        <div className="relative max-w-2xl xl:max-w-3xl">
          {/* Giant Faint Outlined Watermark Letter "j" with subtle scroll parallax */}
          <motion.span
            style={{ y: watermarkY, opacity: watermarkOpacity }}
            aria-hidden="true"
            className="hidden sm:block absolute -top-20 -left-10 lg:-left-16 text-[240px] md:text-[320px] lg:text-[400px] font-heading lowercase font-normal leading-none gleamy-outline-text select-none pointer-events-none -z-10 will-change-transform"
          >
            j
          </motion.span>

          {/* Subtle status / identity pill (stacks cleanly on mobile phones) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center gap-3 sm:gap-4 mb-5"
          >
            <div className="flex items-center gap-3">
              <img
                src="/images/mugdho-shah-md-al-junaid.jpg"
                alt="Mugdho — Shah Md Al Junaid (BAUST CSE)"
                width="48"
                height="48"
                className="w-11 h-11 sm:w-12 sm:h-12 rounded-full object-cover border border-[#ff7e21]/70 shadow-md shrink-0"
              />
              <span className="sm:hidden inline-flex items-center gap-1.5 font-label text-[10px] uppercase tracking-[0.12em] text-[#ff7e21] px-2.5 py-1 border border-[#ff7e21]/30 bg-[#ff7e21]/5">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff7e21] opacity-75" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#ff7e21]" />
                </span>
                Available
              </span>
            </div>
            <div className="font-label text-[11px] sm:text-[13px] uppercase tracking-[0.1em] sm:tracking-[0.12em] text-gray-600 dark:text-[#cbcbcb] flex flex-wrap items-center gap-2 sm:gap-2.5">
              <span className="text-gray-950 dark:text-white font-medium">
                {personal?.name || "Shah Md Al Junaid"}{" "}
                <span className="text-gray-500 dark:text-[#9a9a9a] font-normal">(Mugdho)</span>
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#ff7e21]" />
              <span className="inline-flex items-center">
                {typedText || "Machine Learning Engineer"}
                <span className="inline-block w-[2px] h-3.5 bg-[#ff7e21] ml-1 animate-[blink_1s_infinite]" />
              </span>
              <span className="hidden sm:inline-flex items-center gap-1.5 text-[10px] text-[#ff7e21] px-2 py-0.5 border border-[#ff7e21]/30 bg-[#ff7e21]/5">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff7e21] opacity-75" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#ff7e21]" />
                </span>
                Available
              </span>
            </div>
            {isMadMode && <CIBuildStatusBadge />}
          </motion.div>

          {/* Iconic Staggered Headline with alternating White / Gray words (Figma 1:156) */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="font-heading font-normal capitalize text-[38px] sm:text-[54px] md:text-[64px] lg:text-[74px] leading-[1.16] sm:leading-[1.18] tracking-[-0.015em]"
          >
            <span className="block">
              <span className="text-gray-950 dark:text-white">AI.</span>
              <span className="text-gray-400 dark:text-[#7e7e7e]">Systems</span>
              <span className="text-gray-950 dark:text-white">.</span>
              <span className="text-gray-500 dark:text-[#6f6f6f]">Product</span>
              <span className="text-gray-700 dark:text-[#d0d0d0]">.</span>
            </span>
            <span className="block text-gray-950 dark:text-white">
              Full-Stack Engineering.
            </span>
            <span className="block text-gray-950 dark:text-white">
              &amp;More<span className="text-[#ff7e21]">.</span>
            </span>
          </motion.h1>

          {/* Tagline + Editorial CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-6 sm:mt-7 flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-10"
          >
            <p className="text-sm sm:text-base font-sans text-gray-600 dark:text-[#cbcbcb] max-w-md leading-relaxed">
              {personal?.tagline || "Build the Machines by Machines"} — B.Sc in CSE at BAUST, architecting performant web platforms and applied AI systems.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.35 }}
            className="mt-7 flex flex-wrap items-center gap-8 sm:gap-12"
          >
            <GleamyButton onClick={() => scrollTo("projects")} alwaysShowAccent>
              View Portfolio
            </GleamyButton>
            <GleamyButton
              onClick={() => scrollTo("contact")}
              alwaysShowAccent={false}
              className="text-gray-700 dark:text-white/85 hover:text-white"
            >
              Contact us
            </GleamyButton>
          </motion.div>

          {isMadMode && (
            <div className="mt-12 space-y-6 max-w-3xl">
              <ThreeHeroScene />
              <LiveCodingFeed />
            </div>
          )}
        </div>
      </div>

      {/* ===== BOTTOM-RIGHT CIRCULAR WATCH/SCROLL BADGE (Figma Node 1:133, anchored in Hero) ===== */}
      <button
        type="button"
        onClick={() => scrollTo("about")}
        aria-label="Scroll to About Us section"
        className="hidden sm:flex absolute right-7 bottom-10 lg:bottom-12 z-30 w-[92px] h-[92px] items-center justify-center rounded-full bg-white/80 dark:bg-black/75 backdrop-blur-md p-1 shadow-xl group cursor-pointer"
      >
        <svg
          viewBox="0 0 110 110"
          className="w-full h-full animate-spin-slow text-gray-800 dark:text-white"
        >
          <defs>
            <path
              id="gleamyWatchPath"
              d="M 55, 55 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
            />
          </defs>
          <text
            fill="currentColor"
            fontSize="9.2"
            fontFamily="Roboto, sans-serif"
            letterSpacing="3.3"
            className="uppercase"
          >
            <textPath href="#gleamyWatchPath" startOffset="0%">
              SCROLL • TO • EXPLORE •
            </textPath>
          </text>
        </svg>
        <span className="absolute w-[58px] h-[58px] rounded-full bg-gray-900 dark:bg-white flex items-center justify-center shadow-xl transition-transform duration-300 group-hover:scale-105">
          <Play
            size={16}
            className="fill-[#ff7e21] text-[#ff7e21] rotate-90 transition-transform duration-300 group-hover:translate-y-0.5"
          />
        </span>
      </button>
    </section>
  );
}
