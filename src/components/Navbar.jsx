import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, Sun, Moon, Terminal, Sparkles, ShoppingBag, ArrowUpRight, Palette, Check } from "lucide-react";
import { useScrollspy } from "../hooks/useScrollspy";
import { useTheme, themes } from "../hooks/useTheme";
import { usePersonalInfo } from "../hooks/useSupabaseData";
import Logo from "./ui/Logo";
import VirtualIdCard from "./VirtualIdCard";
import TerminalOverlay from "./ui/TerminalOverlay";

const navLinks = [
  { id: "hero", label: "Home", index: "01" },
  { id: "about", label: "About Us", index: "02" },
  { id: "skills", label: "Expertise", index: "03" },
  { id: "projects", label: "Portfolio", index: "04" },
  { id: "apps", label: "Apps", index: "05" },
  { id: "publications", label: "Research", index: "06" },
  { id: "resume", label: "Resume", index: "07" },
  { id: "contact", label: "Contact", index: "08" },
];

export default function Navbar({ isDark, toggleDark }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isVidOpen, setIsVidOpen] = useState(false);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const { theme: currentTheme, setTheme } = useTheme();
  const { data: personal } = usePersonalInfo();
  const activeSection = useScrollspy();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    const handleEsc = (e) => {
      if (e.key === "Escape" && menuOpen) setMenuOpen(false);
    };
    window.addEventListener("keydown", handleEsc);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEsc);
    };
  }, [menuOpen]);

  const scrollTo = (id) => {
    setMenuOpen(false);
    if (location.pathname !== "/") {
      navigate("/#" + id);
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      const offset = 64;
      const y = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const triggerCmdK = () => {
    window.dispatchEvent(new KeyboardEvent("keydown", { key: "k", metaKey: true }));
  };

  const socialItems = [
    { label: "GH", title: "GitHub", href: personal?.social?.github || "https://github.com/MugdhoandMuntaha" },
    { label: "LI", title: "LinkedIn", href: personal?.social?.linkedin || "https://www.linkedin.com/in/shah-md-al-junaid-5b9b93402" },
    { label: "TW", title: "Twitter / X", href: personal?.social?.twitter || "https://x.com/junaidmugdho" },
    { label: "ML", title: "Email", href: `mailto:${personal?.email || "junaedalmugdho@gmail.com"}` },
  ];

  return (
    <>
      {/* Subtle 2px signature orange reading progress hairline */}
      <div
        className="fixed top-0 left-0 right-0 h-[2px] z-[70] pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="h-full bg-[#ff7e21] transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Gleamy 3-column Minimalist Header matching Figma Frame 1:45 */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/90 dark:bg-black/85 backdrop-blur-xl border-b border-black/10 dark:border-white/10 py-3.5"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-14 flex items-center justify-between">
          {/* Left: Uppercase Social Links with #FF7E21 dot separators */}
          <div className="hidden md:flex items-center gap-3.5 lg:gap-4 font-heading text-[13px] tracking-[0.06em] uppercase text-gray-800 dark:text-white">
            {socialItems.map((item, idx) => (
              <div key={item.label} className="flex items-center gap-3.5 lg:gap-4">
                <a
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  title={item.title}
                  className="hover:text-[#ff7e21] transition-colors cursor-pointer"
                >
                  {item.label}
                </a>
                {idx < socialItems.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="w-[5px] h-[5px] rounded-full bg-[#ff7e21] shrink-0"
                  />
                )}
              </div>
            ))}
          </div>

          {/* Mobile left search icon with 44x44 touch target */}
          <div className="md:hidden flex items-center -ml-2">
            <button
              type="button"
              onClick={triggerCmdK}
              aria-label="Search"
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-gray-800 dark:text-white hover:text-[#ff7e21] transition-colors cursor-pointer"
            >
              <Search size={19} />
            </button>
          </div>

          {/* Center: Minimalist Wordmark Logo */}
          <button
            type="button"
            onClick={() => scrollTo("hero")}
            className="cursor-pointer focus-visible:ring-2 focus-visible:ring-[#ff7e21] rounded-md px-1"
            aria-label="Scroll to top"
          >
            <Logo />
          </button>

          {/* Right: Search Icon | Vertical Hairline | MENU + Asymmetric Bars */}
          <div className="flex items-center gap-4 sm:gap-7">
            <button
              type="button"
              onClick={triggerCmdK}
              aria-label="Open command search (Cmd+K)"
              title="Search (⌘K)"
              className="hidden md:inline-flex items-center justify-center text-gray-800 dark:text-white hover:text-[#ff7e21] transition-colors cursor-pointer"
            >
              <Search size={18} strokeWidth={1.75} />
            </button>

            <span
              aria-hidden="true"
              className="hidden md:block h-8 w-[1px] bg-black/15 dark:bg-white/25"
            />

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              className="min-w-[44px] min-h-[44px] -mr-2 sm:mr-0 inline-flex items-center justify-center gap-4 group cursor-pointer text-gray-900 dark:text-white hover:text-[#ff7e21] transition-colors px-2"
            >
              <span className="font-heading text-[13px] tracking-[0.06em] uppercase hidden sm:inline">
                Menu
              </span>
              {/* Iconic 2-line asymmetric menu bars matching Figma Group 8710 */}
              <span className="flex flex-col items-end gap-[6px] w-7">
                <span className="block h-[2px] w-7 bg-current transition-all duration-300 group-hover:bg-[#ff7e21]" />
                <span className="block h-[2px] w-[19px] bg-current transition-all duration-300 group-hover:w-7 group-hover:bg-[#ff7e21]" />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Editorial Gleamy Navigation Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-[80] bg-[#fafafa] dark:bg-black text-gray-950 dark:text-white overflow-y-auto"
          >
            {/* Ambient radial glow + giant watermark */}
            <div className="fixed inset-0 gleamy-radial-glow pointer-events-none" />
            <span
              aria-hidden="true"
              className="hidden md:block fixed -bottom-24 right-8 text-[360px] font-heading lowercase leading-none gleamy-outline-text pointer-events-none select-none"
            >
              j
            </span>

            {/* Overlay Header */}
            <div className="max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-14 py-6 flex items-center justify-between relative z-10 border-b border-black/10 dark:border-white/10">
              <Logo />

              <div className="flex items-center gap-2 sm:gap-5">
                <button
                  type="button"
                  onClick={toggleDark}
                  className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-gray-700 dark:text-white/80 hover:text-[#ff7e21] transition-colors cursor-pointer"
                  aria-label="Toggle light or dark mode"
                >
                  {isDark ? <Sun size={18} /> : <Moon size={18} />}
                </button>

                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  className="min-h-[44px] px-2 inline-flex items-center gap-2.5 font-heading text-[13px] tracking-[0.06em] uppercase hover:text-[#ff7e21] transition-colors cursor-pointer"
                  aria-label="Close navigation menu"
                >
                  <span>Close</span>
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Overlay Body */}
            <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 py-12 lg:py-16 grid lg:grid-cols-12 gap-12 relative z-10">
              {/* Primary Navigation Links */}
              <nav className="lg:col-span-7 flex flex-col gap-3 sm:gap-4" aria-label="Primary navigation">
                {navLinks.map((link, i) => {
                  const isActive = activeSection === link.id;
                  return (
                    <motion.button
                      key={link.id}
                      initial={{ opacity: 0, x: -24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.03 * i, duration: 0.3 }}
                      onClick={() => scrollTo(link.id)}
                      className={`group flex items-baseline gap-5 text-left py-1.5 cursor-pointer transition-colors ${
                        isActive ? "text-[#ff7e21]" : "text-gray-900 dark:text-white hover:text-[#ff7e21]"
                      }`}
                    >
                      <span className="font-label text-xs tracking-[0.1em] text-[#ff7e21]">
                        {link.index}
                      </span>
                      <span className="font-heading text-3xl sm:text-5xl font-normal uppercase tracking-[0.02em] transition-transform duration-200 group-hover:translate-x-2">
                        {link.label}
                      </span>
                      <ArrowUpRight
                        size={24}
                        className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-[#ff7e21]"
                      />
                    </motion.button>
                  );
                })}
              </nav>

              {/* Secondary Tools & Info Column */}
              <div className="lg:col-span-5 flex flex-col justify-between gap-10 lg:pl-10 lg:border-l border-black/10 dark:border-white/10">
                <div className="space-y-6">
                  <p className="font-label text-xs uppercase tracking-[0.14em] text-gray-500 dark:text-[#7e7e7e]">
                    Interactive Tools &amp; Routes
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                    <Link
                      to="/store"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center justify-between px-5 py-4 bg-black/5 dark:bg-[#141414] border border-black/10 dark:border-white/10 hover:border-[#ff7e21] transition-colors cursor-pointer"
                    >
                      <span className="flex items-center gap-3 font-heading text-sm uppercase tracking-[0.04em]">
                        <ShoppingBag size={16} className="text-[#ff7e21]" />
                        App Marketplace
                      </span>
                      <ArrowUpRight size={16} className="text-[#ff7e21]" />
                    </Link>

                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        setIsVidOpen(true);
                      }}
                      className="flex items-center justify-between px-5 py-4 bg-black/5 dark:bg-[#141414] border border-black/10 dark:border-white/10 hover:border-[#ff7e21] transition-colors cursor-pointer text-left"
                    >
                      <span className="flex items-center gap-3 font-heading text-sm uppercase tracking-[0.04em]">
                        <Sparkles size={16} className="text-[#ff7e21]" />
                        Virtual ID Card
                      </span>
                      <ArrowUpRight size={16} className="text-[#ff7e21]" />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        setIsTerminalOpen(true);
                      }}
                      className="flex items-center justify-between px-5 py-4 bg-black/5 dark:bg-[#141414] border border-black/10 dark:border-white/10 hover:border-[#ff7e21] transition-colors cursor-pointer text-left"
                    >
                      <span className="flex items-center gap-3 font-heading text-sm uppercase tracking-[0.04em]">
                        <Terminal size={16} className="text-[#ff7e21]" />
                        Terminal CLI Mode
                      </span>
                      <ArrowUpRight size={16} className="text-[#ff7e21]" />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        triggerCmdK();
                      }}
                      className="flex items-center justify-between px-5 py-4 bg-black/5 dark:bg-[#141414] border border-black/10 dark:border-white/10 hover:border-[#ff7e21] transition-colors cursor-pointer text-left"
                    >
                      <span className="flex items-center gap-3 font-heading text-sm uppercase tracking-[0.04em]">
                        <Search size={16} className="text-[#ff7e21]" />
                        Command Palette
                      </span>
                      <kbd className="text-[11px] font-mono text-gray-500 dark:text-[#cbcbcb]">⌘K</kbd>
                    </button>
                  </div>
                </div>

                {/* Color Accent Themes */}
                <div className="space-y-3">
                  <p className="font-label text-xs uppercase tracking-[0.14em] text-gray-500 dark:text-[#7e7e7e] flex items-center gap-2">
                    <Palette size={13} /> Accent Palette
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {themes.map((t) => {
                      const active = currentTheme === t.id;
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setTheme(t.id)}
                          className={`inline-flex items-center gap-2 px-3 py-1.5 text-xs font-label uppercase tracking-[0.05em] border transition-colors cursor-pointer ${
                            active
                              ? "border-[#ff7e21] text-[#ff7e21] bg-[#ff7e21]/10"
                              : "border-black/15 dark:border-white/15 text-gray-600 dark:text-[#cbcbcb] hover:border-black/40 dark:hover:border-white/40"
                          }`}
                        >
                          <span className={`w-2.5 h-2.5 rounded-full ${t.color}`} />
                          {t.label}
                          {active && <Check size={12} />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-4 border-t border-black/10 dark:border-white/10 text-xs font-label uppercase tracking-[0.08em] text-gray-500 dark:text-[#7e7e7e] space-y-1">
                  <p className="text-gray-900 dark:text-white">{personal?.email || "junaedalmugdho@gmail.com"}</p>
                  <p>{personal?.location || "Rangpur, Bangladesh"} • BAUST CSE</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <VirtualIdCard isOpen={isVidOpen} onClose={() => setIsVidOpen(false)} isDark={isDark} />
      <TerminalOverlay isOpen={isTerminalOpen} onClose={() => setIsTerminalOpen(false)} />
    </>
  );
}
