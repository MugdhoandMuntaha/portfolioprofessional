import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Command,
  Compass,
  Folder,
  User,
  Zap,
  Copy,
  ExternalLink,
  Volume2,
  VolumeX,
  Palette,
  ArrowUp,
  Search,
  Bot,
  FileText,
  Shield,
  Layers,
  Check,
  Share2,
} from "lucide-react";
import { useTheme, themes } from "../../hooks/useTheme";
import { useMadMode } from "../../hooks/useMadMode";

// Audio Synthesizer for Sci-Fi HUD Sound Effects
const playHudSound = (type) => {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();

    if (type === "open") {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(440, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.08);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.08);
    } else if (type === "hover") {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(600, ctx.currentTime);
      gain.gain.setValueAtTime(0.02, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.03);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.03);
    } else if (type === "click") {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime(520, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1040, ctx.currentTime + 0.06);
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.06);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.06);
    }
  } catch {
    // Ignore audio context errors if browser blocks autoplay audio
  }
};

export default function FuturisticContextMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [selectedText, setSelectedText] = useState("");
  const [targetInfo, setTargetInfo] = useState({ linkUrl: null, imgSrc: null });
  const [nativeOverride, setNativeOverride] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const menuRef = useRef(null);

  const { theme, setTheme } = useTheme();
  const { isMadMode, toggleMadMode } = useMadMode();

  // Helper to show futuristic HUD toast notification
  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2400);
  };

  // Handle right-click event globally
  const handleContextMenu = useCallback(
    (e) => {
      // If Shift key is pressed or native mode toggled on, allow browser default context menu
      if (e.shiftKey || nativeOverride) {
        return;
      }

      e.preventDefault();

      // Get selected text if any
      const text = window.getSelection() ? window.getSelection().toString().trim() : "";
      setSelectedText(text);

      // Check if target element is a link or image
      const target = e.target;
      const link = target.closest("a");
      const img = target.closest("img");

      setTargetInfo({
        linkUrl: link ? link.href : null,
        imgSrc: img ? img.src : null,
      });

      // Calculate bounds so context menu stays inside viewport
      const menuWidth = 260;
      const menuHeight = 380;
      const windowWidth = window.innerWidth;
      const windowHeight = window.innerHeight;

      let x = e.clientX;
      let y = e.clientY;

      if (x + menuWidth > windowWidth - 10) {
        x = windowWidth - menuWidth - 10;
      }
      if (y + menuHeight > windowHeight - 10) {
        y = windowHeight - menuHeight - 10;
      }

      setPosition({ x, y });
      setIsOpen(true);
      playHudSound("open");
    },
    [nativeOverride]
  );

  // Close menu on click outside, scroll, resize, or escape key
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    const handleScrollOrResize = () => {
      setIsOpen(false);
    };

    window.addEventListener("contextmenu", handleContextMenu);
    window.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("scroll", handleScrollOrResize, true);
    window.addEventListener("resize", handleScrollOrResize);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("contextmenu", handleContextMenu);
      window.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("scroll", handleScrollOrResize, true);
      window.removeEventListener("resize", handleScrollOrResize);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [handleContextMenu]);

  // Smooth scroll utility
  const scrollToSection = (id) => {
    setIsOpen(false);
    playHudSound("click");
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const y = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  // Actions
  const copyToClipboard = (text, label) => {
    navigator.clipboard.writeText(text);
    showToast(`COPIED: ${label.toUpperCase()}`);
    setIsOpen(false);
    playHudSound("click");
  };

  const openCommandPalette = () => {
    setIsOpen(false);
    playHudSound("click");
    window.dispatchEvent(
      new KeyboardEvent("keydown", { key: "k", metaKey: true, ctrlKey: true, bubbles: true })
    );
  };

  const openAIChatbot = (prefillPrompt) => {
    setIsOpen(false);
    playHudSound("click");
    window.dispatchEvent(
      new CustomEvent("open-ai-chatbot", { detail: { prompt: prefillPrompt } })
    );
    showToast("AI HUD ASSISTANT ENGAGED");
  };

  const searchGoogle = (query) => {
    setIsOpen(false);
    playHudSound("click");
    window.open(`https://www.google.com/search?q=${encodeURIComponent(query)}`, "_blank");
  };

  // Theme Accent Styling mapping
  let borderGlow = "border-cyan-500/40 shadow-[0_0_25px_rgba(6,182,212,0.25)] text-cyan-400";
  let badgeColor = "bg-cyan-500/20 text-cyan-300 border-cyan-500/30";
  let scanlineGrad = "from-cyan-500 via-fuchsia-500 to-indigo-500";

  if (theme === "bmw") {
    borderGlow = "border-blue-500/40 shadow-[0_0_25px_rgba(0,153,255,0.25)] text-blue-400";
    badgeColor = "bg-blue-600/20 text-blue-300 border-blue-500/30";
    scanlineGrad = "from-sky-400 via-blue-600 to-red-500";
  } else if (theme === "sakura") {
    borderGlow = "border-rose-500/40 shadow-[0_0_25px_rgba(244,63,94,0.25)] text-rose-400";
    badgeColor = "bg-rose-500/20 text-rose-300 border-rose-500/30";
    scanlineGrad = "from-rose-400 via-pink-500 to-purple-500";
  } else if (theme === "indigo") {
    borderGlow = "border-indigo-500/40 shadow-[0_0_25px_rgba(99,102,241,0.25)] text-indigo-400";
    badgeColor = "bg-indigo-500/20 text-indigo-300 border-indigo-500/30";
    scanlineGrad = "from-sky-400 via-indigo-500 to-purple-600";
  } else if (theme === "emerald") {
    borderGlow = "border-emerald-500/40 shadow-[0_0_25px_rgba(16,185,129,0.25)] text-emerald-400";
    badgeColor = "bg-emerald-500/20 text-emerald-300 border-emerald-500/30";
    scanlineGrad = "from-emerald-400 via-teal-500 to-cyan-500";
  } else if (theme === "warm") {
    borderGlow = "border-amber-500/40 shadow-[0_0_25px_rgba(245,158,11,0.25)] text-amber-400";
    badgeColor = "bg-amber-500/20 text-amber-300 border-amber-500/30";
    scanlineGrad = "from-amber-400 via-orange-500 to-red-500";
  }

  return (
    <>
      {/* HUD Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.9 }}
            className="fixed bottom-8 right-8 z-[99999] flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-gray-950/95 dark:bg-black/95 text-xs font-mono font-bold text-white border border-cyan-500/40 shadow-2xl backdrop-blur-xl"
          >
            <Sparkles size={14} className="text-cyan-400 animate-spin-slow" />
            <span className="tracking-wider">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Futuristic Context Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={menuRef}
            initial={{ opacity: 0, scale: 0.88, y: -8, rotateX: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: -5 }}
            transition={{ type: "spring", stiffness: 450, damping: 28 }}
            style={{
              top: `${position.y}px`,
              left: `${position.x}px`,
            }}
            className={`fixed z-[99990] w-64 rounded-2xl bg-gray-950/92 dark:bg-black/95 border backdrop-blur-2xl shadow-2xl text-gray-200 overflow-hidden font-sans select-none ${borderGlow}`}
          >
            {/* Top Scanning Line */}
            <div className={`h-1 w-full bg-gradient-to-r ${scanlineGrad} animate-pulse`} />

            {/* Corner Tech Reticles */}
            <div className="absolute top-2 left-2 text-[8px] font-mono text-gray-500 opacity-60">┌</div>
            <div className="absolute top-2 right-2 text-[8px] font-mono text-gray-500 opacity-60">┐</div>
            <div className="absolute bottom-2 left-2 text-[8px] font-mono text-gray-500 opacity-60">└</div>
            <div className="absolute bottom-2 right-2 text-[8px] font-mono text-gray-500 opacity-60">┘</div>

            {/* Header HUD Status Bar */}
            <div className="flex items-center justify-between px-3.5 py-2 border-b border-white/10 bg-white/5 text-[10px] font-mono">
              <div className="flex items-center gap-1.5 font-bold tracking-wider text-gray-300">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
                <span>HUD // V3.0</span>
              </div>
              <span className={`px-2 py-0.5 rounded-full border text-[9px] font-bold uppercase ${badgeColor}`}>
                {theme}
              </span>
            </div>

            {/* Content Area */}
            <div className="p-1.5 space-y-1">
              {/* Contextual Text Selection Menu items if text selected */}
              {selectedText && (
                <div className="p-1 mb-1 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-xs">
                  <p className="text-[10px] font-mono text-cyan-300 truncate px-2 py-0.5">
                    "{selectedText}"
                  </p>
                  <button
                    onMouseEnter={() => playHudSound("hover")}
                    onClick={() => openAIChatbot(`Explain this code/text: "${selectedText}"`)}
                    className="w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-left hover:bg-cyan-500/20 text-cyan-200 transition-colors text-xs cursor-pointer font-medium"
                  >
                    <Bot size={13} className="text-cyan-400" />
                    <span>Ask AI About Selection</span>
                  </button>
                  <button
                    onMouseEnter={() => playHudSound("hover")}
                    onClick={() => copyToClipboard(selectedText, "Selected Text")}
                    className="w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-left hover:bg-white/10 text-gray-200 transition-colors text-xs cursor-pointer font-medium"
                  >
                    <Copy size={13} className="text-gray-400" />
                    <span>Copy Selection</span>
                  </button>
                  <button
                    onMouseEnter={() => playHudSound("hover")}
                    onClick={() => searchGoogle(selectedText)}
                    className="w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-left hover:bg-white/10 text-gray-200 transition-colors text-xs cursor-pointer font-medium"
                  >
                    <Search size={13} className="text-gray-400" />
                    <span>Search Web</span>
                  </button>
                </div>
              )}

              {/* Contextual Link right click */}
              {targetInfo.linkUrl && (
                <button
                  onMouseEnter={() => playHudSound("hover")}
                  onClick={() => copyToClipboard(targetInfo.linkUrl, "Link URL")}
                  className="w-full flex items-center gap-2.5 px-3 py-1.5 rounded-xl hover:bg-white/10 text-xs text-cyan-300 font-medium transition-colors cursor-pointer"
                >
                  <ExternalLink size={13} />
                  <span className="truncate">Copy Target Link</span>
                </button>
              )}

              {/* Core Futuristic Controls */}
              <div className="space-y-0.5">
                {/* Command Palette */}
                <button
                  onMouseEnter={() => playHudSound("hover")}
                  onClick={openCommandPalette}
                  className="w-full flex items-center justify-between px-3 py-1.5 rounded-xl hover:bg-white/10 text-xs text-gray-200 font-medium transition-colors cursor-pointer group"
                >
                  <div className="flex items-center gap-2.5">
                    <Command size={14} className="text-indigo-400 group-hover:scale-110 transition-transform" />
                    <span>Command Search</span>
                  </div>
                  <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-[9px] font-mono text-gray-400">⌘K</kbd>
                </button>

                {/* MAD Mode Toggle */}
                <button
                  onMouseEnter={() => playHudSound("hover")}
                  onClick={() => {
                    toggleMadMode();
                    playHudSound("click");
                    showToast(`MAD MODE: ${!isMadMode ? "ACTIVATED" : "DEACTIVATED"}`);
                    setIsOpen(false);
                  }}
                  className="w-full flex items-center justify-between px-3 py-1.5 rounded-xl hover:bg-amber-500/10 text-xs text-gray-200 font-medium transition-colors cursor-pointer group"
                >
                  <div className="flex items-center gap-2.5">
                    <Zap size={14} className={isMadMode ? "text-amber-400 fill-amber-400 animate-pulse" : "text-gray-400"} />
                    <span>MAD Dashboard</span>
                  </div>
                  <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded ${isMadMode ? "bg-amber-500/20 text-amber-300" : "bg-white/5 text-gray-500"}`}>
                    {isMadMode ? "ON" : "OFF"}
                  </span>
                </button>

                {/* AI Chatbot */}
                <button
                  onMouseEnter={() => playHudSound("hover")}
                  onClick={() => openAIChatbot("Hello! Introduce yourself.")}
                  className="w-full flex items-center justify-between px-3 py-1.5 rounded-xl hover:bg-white/10 text-xs text-gray-200 font-medium transition-colors cursor-pointer group"
                >
                  <div className="flex items-center gap-2.5">
                    <Bot size={14} className="text-cyan-400 group-hover:rotate-12 transition-transform" />
                    <span>AI Assistant</span>
                  </div>
                  <span className="text-[9px] font-mono text-cyan-400">LIVE</span>
                </button>

                {/* Replay CSE Matrix Loader Intro */}
                <button
                  onMouseEnter={() => playHudSound("hover")}
                  onClick={() => {
                    setIsOpen(false);
                    playHudSound("click");
                    window.dispatchEvent(new CustomEvent("replay-cse-intro"));
                  }}
                  className="w-full flex items-center justify-between px-3 py-1.5 rounded-xl hover:bg-cyan-500/10 text-xs text-cyan-300 font-medium transition-colors cursor-pointer group"
                >
                  <div className="flex items-center gap-2.5">
                    <Layers size={14} className="text-cyan-400 group-hover:rotate-180 transition-transform duration-500" />
                    <span>CSE Core Courses Intro</span>
                  </div>
                  <span className="text-[9px] font-mono text-cyan-400 font-bold">REPLAY</span>
                </button>
              </div>

              {/* Separator */}
              <div className="my-1 border-t border-white/10" />

              {/* Quick Navigation */}
              <div className="space-y-0.5">
                <p className="px-3 text-[9px] font-mono uppercase tracking-wider text-gray-500 font-semibold">
                  Navigation
                </p>
                <button
                  onMouseEnter={() => playHudSound("hover")}
                  onClick={() => scrollToSection("projects")}
                  className="w-full flex items-center gap-2.5 px-3 py-1.5 rounded-xl hover:bg-white/10 text-xs text-gray-300 font-medium transition-colors cursor-pointer"
                >
                  <Folder size={13} className="text-purple-400" />
                  <span>Projects Showcase</span>
                </button>
                <button
                  onMouseEnter={() => playHudSound("hover")}
                  onClick={() => scrollToSection("about")}
                  className="w-full flex items-center gap-2.5 px-3 py-1.5 rounded-xl hover:bg-white/10 text-xs text-gray-300 font-medium transition-colors cursor-pointer"
                >
                  <User size={13} className="text-blue-400" />
                  <span>About Shah Md Al Junaid</span>
                </button>
                <button
                  onMouseEnter={() => playHudSound("hover")}
                  onClick={() => scrollToSection("contact")}
                  className="w-full flex items-center gap-2.5 px-3 py-1.5 rounded-xl hover:bg-white/10 text-xs text-gray-300 font-medium transition-colors cursor-pointer"
                >
                  <Compass size={13} className="text-emerald-400" />
                  <span>Contact & Reach Out</span>
                </button>
              </div>

              {/* Separator */}
              <div className="my-1 border-t border-white/10" />

              {/* Dynamic Theme Picker Sub-Row */}
              <div className="px-2 py-1">
                <p className="text-[9px] font-mono uppercase tracking-wider text-gray-500 font-semibold mb-1.5 px-1">
                  Theme Preset Matrix
                </p>
                <div className="grid grid-cols-6 gap-1">
                  {themes.map((t) => {
                    const isActive = theme === t.id;
                    return (
                      <button
                        key={t.id}
                        onMouseEnter={() => playHudSound("hover")}
                        onClick={() => {
                          setTheme(t.id);
                          playHudSound("click");
                          showToast(`THEME: ${t.label.toUpperCase()}`);
                        }}
                        title={t.label}
                        className={`w-7 h-7 rounded-lg flex items-center justify-center transition-all cursor-pointer ${t.color} ${
                          isActive ? "ring-2 ring-white scale-110 shadow-lg" : "opacity-75 hover:opacity-100 hover:scale-105"
                        }`}
                      >
                        {isActive && <Check size={12} className="text-white drop-shadow-md" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Quick Tools */}
              <div className="my-1 border-t border-white/10" />
              <div className="flex items-center gap-1 px-1">
                <button
                  onMouseEnter={() => playHudSound("hover")}
                  onClick={() => copyToClipboard(window.location.href, "Portfolio Link")}
                  className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-[11px] font-medium text-gray-300 transition-colors cursor-pointer"
                  title="Copy Page URL"
                >
                  <Share2 size={12} className="text-gray-400" />
                  <span>Copy Link</span>
                </button>

                <button
                  onMouseEnter={() => playHudSound("hover")}
                  onClick={() => {
                    window.scrollTo({ top: 0, behavior: "smooth" });
                    setIsOpen(false);
                    playHudSound("click");
                  }}
                  className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 transition-colors cursor-pointer"
                  title="Scroll to Top"
                >
                  <ArrowUp size={14} />
                </button>

                <button
                  onMouseEnter={() => playHudSound("hover")}
                  onClick={() => {
                    setNativeOverride((prev) => !prev);
                    playHudSound("click");
                    showToast(nativeOverride ? "FUTURISTIC MENU ACTIVE" : "NATIVE BROWSER MENU ACTIVE");
                    setIsOpen(false);
                  }}
                  className={`p-1.5 rounded-xl transition-colors cursor-pointer ${
                    nativeOverride ? "bg-red-500/20 text-red-400" : "bg-white/5 text-gray-400 hover:text-white"
                  }`}
                  title={nativeOverride ? "Native Right Click Enabled" : "Enable Native Browser Right Click"}
                >
                  <Shield size={14} />
                </button>
              </div>
            </div>

            {/* Footer Tech Info */}
            <div className="px-3.5 py-1.5 border-t border-white/10 bg-black/40 text-[9px] font-mono text-gray-500 flex items-center justify-between">
              <span>HOLD SHIFT = NATIVE MENU</span>
              <span className="text-cyan-500 font-bold">PORTFOLIO OS</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
