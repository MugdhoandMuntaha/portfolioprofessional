import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon, Palette, Sparkles, Search, Check, Terminal, Play, ShoppingBag } from "lucide-react";
import { useScrollspy } from "../hooks/useScrollspy";
import { useTheme, themes } from "../hooks/useTheme";
import Logo from "./ui/Logo";
import VirtualIdCard from "./VirtualIdCard";
import TerminalOverlay from "./ui/TerminalOverlay";

const navLinks = [
  { id: "hero", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "apps", label: "Apps" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "publications", label: "Publications" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
];

export default function Navbar({ isDark, toggleDark }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const [isVidOpen, setIsVidOpen] = useState(false);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const { theme: currentTheme, setTheme } = useTheme();
  const activeSection = useScrollspy();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const scrollTo = (id) => {
    setIsOpen(false);
    if (location.pathname !== "/") {
      navigate("/#" + id);
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const y = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const triggerCmdK = () => {
    window.dispatchEvent(new KeyboardEvent("keydown", { key: "k", metaKey: true }));
  };

  return (
    <>
      {/* Top Reading Progress Bar */}
      <div
        className="fixed top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-indigo-500 via-violet-500 to-pink-500 z-[60] transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "py-2 sm:py-3" : "py-4 sm:py-5"
        }`}
      >
        <div
          className={`mx-auto px-4 sm:px-6 transition-all duration-300 ${
            scrolled
              ? "max-w-7xl rounded-2xl md:rounded-full bg-white/80 dark:bg-gray-950/80 backdrop-blur-2xl border border-gray-200/60 dark:border-white/10 shadow-lg shadow-indigo-500/5"
              : "max-w-7xl bg-transparent"
          }`}
        >
          <div className="flex items-center justify-between h-14 sm:h-16 md:h-18">
            {/* Logo */}
            <button
              onClick={() => scrollTo("hero")}
              className="flex items-center group w-auto cursor-pointer focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-xl"
              aria-label="Scroll to top"
            >
              <Logo className="h-9 sm:h-11 md:h-12 w-auto transition-transform group-hover:scale-105" />
            </button>

            {/* Desktop Nav Items (Upgraded Font Size & Spacing) */}
            <div className="hidden lg:flex items-center gap-1.5 bg-gray-100/50 dark:bg-white/5 p-1.5 rounded-full border border-gray-200/30 dark:border-white/5 shadow-inner">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => scrollTo(link.id)}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative px-4 py-2 text-sm font-bold rounded-full transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "text-indigo-600 dark:text-indigo-400"
                        : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="navIndicator"
                        className="absolute inset-0 bg-white dark:bg-white/10 rounded-full shadow-sm -z-10"
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Right side controls */}
            <div className="flex items-center gap-2">
              {/* Terminal CLI Button */}
              <motion.button
                onClick={() => setIsTerminalOpen(true)}
                whileTap={{ scale: 0.95 }}
                className="p-2.5 rounded-2xl bg-gray-100/70 dark:bg-white/10 text-emerald-600 dark:text-emerald-400 hover:bg-gray-200 dark:hover:bg-white/20 transition-colors flex items-center justify-center cursor-pointer border border-emerald-500/20 shadow-xs"
                aria-label="Open Terminal CLI Mode"
                title="Terminal Mode (Ctrl+T)"
              >
                <Terminal size={17} />
              </motion.button>

              {/* Cmd+K Search Button */}
              <button
                onClick={triggerCmdK}
                className="hidden xl:flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-gray-500 dark:text-gray-400 bg-gray-100/70 dark:bg-white/5 hover:bg-gray-200 dark:hover:bg-white/10 border border-gray-200/50 dark:border-white/10 rounded-2xl transition-all cursor-pointer shadow-xs"
                aria-label="Open search command palette"
              >
                <Search size={14} className="text-indigo-500" />
                <span>Search</span>
                <kbd className="px-1.5 py-0.5 rounded bg-white dark:bg-white/10 text-[10px] font-mono font-bold shadow-xs">
                  ⌘K
                </kbd>
              </button>

              {/* Play Store Button */}
              <Link
                to="/store"
                className="flex items-center gap-1.5 px-3 py-2 text-xs font-extrabold uppercase tracking-wider rounded-2xl bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10 hover:from-indigo-500/20 hover:to-pink-500/20 border border-indigo-500/20 dark:border-white/10 text-indigo-600 dark:text-indigo-400 transition-all shadow-xs cursor-pointer font-heading"
                title="Open Junaid Play Store"
              >
                <Play size={12} className="fill-indigo-500 text-indigo-500" />
                <span className="hidden sm:inline">Store</span>
              </Link>

              {/* VID Button */}
              <motion.button
                onClick={() => setIsVidOpen(true)}
                whileTap={{ scale: 0.95 }}
                className="hidden sm:flex px-4 py-2 text-xs font-extrabold uppercase tracking-wider rounded-2xl bg-gradient-to-r from-indigo-500/10 via-violet-500/10 to-indigo-500/5 dark:from-white/5 dark:via-white/10 dark:to-white/5 border border-indigo-500/20 dark:border-white/10 text-indigo-600 dark:text-indigo-400 hover:border-indigo-500 dark:hover:border-indigo-400 hover:bg-indigo-500/10 dark:hover:bg-white/15 transition-all duration-200 cursor-pointer shadow-xs items-center gap-1.5 font-heading"
                aria-label="Open Virtual ID Card"
              >
                <Sparkles size={13} className="animate-pulse text-indigo-500" />
                VID
              </motion.button>

              {/* Theme Selector Dropdown */}
              <div className="relative">
                <motion.button
                  onClick={() => setThemeMenuOpen(!themeMenuOpen)}
                  whileTap={{ scale: 0.9 }}
                  className="p-2.5 rounded-2xl bg-gray-100/70 dark:bg-white/10 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-white/20 transition-colors flex items-center justify-center cursor-pointer"
                  aria-label="Select theme"
                  aria-expanded={themeMenuOpen}
                >
                  <Palette size={17} />
                </motion.button>

                <AnimatePresence>
                  {themeMenuOpen && (
                    <>
                      <div
                        className="fixed inset-0 z-30"
                        onClick={() => setThemeMenuOpen(false)}
                      />
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.15 }}
                        className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-900 border border-gray-200/50 dark:border-white/10 rounded-2xl shadow-xl p-2 z-40"
                      >
                        <p className="text-xs font-semibold text-gray-400 dark:text-gray-500 px-3 py-1.5 uppercase tracking-wider">
                          Themes
                        </p>
                        <div className="space-y-0.5">
                          {themes.map((t) => {
                            const isSelected = currentTheme === t.id;
                            return (
                              <button
                                key={t.id}
                                onClick={() => {
                                  setTheme(t.id);
                                  setThemeMenuOpen(false);
                                }}
                                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-colors text-left cursor-pointer ${
                                  isSelected
                                    ? "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400"
                                    : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5"
                                }`}
                              >
                                <div className="flex items-center gap-2.5">
                                  <span className={`w-3.5 h-3.5 rounded-full ${t.color} border border-black/10`} />
                                  {t.label}
                                </div>
                                {isSelected && <Check size={14} className="text-indigo-500" />}
                              </button>
                            );
                          })}
                        </div>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>

              {/* Dark / Light Toggle */}
              <motion.button
                onClick={toggleDark}
                whileTap={{ scale: 0.9 }}
                className="p-2.5 rounded-2xl bg-gray-100/70 dark:bg-white/10 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-white/20 transition-colors cursor-pointer"
                aria-label="Toggle dark mode"
              >
                <AnimatePresence mode="wait">
                  {isDark ? (
                    <motion.div
                      key="sun"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Sun size={17} />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="moon"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Moon size={17} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>

              {/* Mobile Menu Drawer Toggle */}
              <motion.button
                onClick={() => setIsOpen(!isOpen)}
                whileTap={{ scale: 0.9 }}
                className="lg:hidden p-2.5 rounded-2xl bg-gray-100/70 dark:bg-white/10 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-white/20 transition-colors cursor-pointer"
                aria-label="Toggle menu"
                aria-expanded={isOpen}
              >
                {isOpen ? <X size={20} /> : <Menu size={20} />}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Navigation Sheet */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="absolute right-0 top-0 bottom-0 w-80 bg-white dark:bg-gray-950 shadow-2xl border-l border-gray-200 dark:border-white/10 p-6 pt-20 flex flex-col justify-between"
            >
              <div className="space-y-1">
                <p className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-3 px-3">
                  Navigation
                </p>
                {navLinks.map((link, i) => {
                  const isActive = activeSection === link.id;
                  return (
                    <motion.button
                      key={link.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 * i }}
                      onClick={() => scrollTo(link.id)}
                      className={`w-full flex items-center justify-between text-left px-4 py-3.5 rounded-2xl text-base font-bold transition-all cursor-pointer ${
                        isActive
                          ? "bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20"
                          : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5"
                      }`}
                    >
                      {link.label}
                      {isActive && <div className="w-2.5 h-2.5 rounded-full bg-indigo-500" />}
                    </motion.button>
                  );
                })}
              </div>

              {/* Mobile Footer Actions */}
              <div className="space-y-3 pt-6 border-t border-gray-100 dark:border-white/5">
                <Link
                  to="/store"
                  onClick={() => setIsOpen(false)}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3.5 rounded-2xl bg-indigo-600 text-white font-bold text-sm shadow-md cursor-pointer hover:bg-indigo-700 transition-all font-heading"
                >
                  <Play size={15} className="fill-white" />
                  Junaid Play Store (Apps)
                </Link>

                <button
                  onClick={() => {
                    setIsOpen(false);
                    triggerCmdK();
                  }}
                  className="w-full flex items-center justify-between px-4 py-3.5 rounded-2xl bg-gray-100 dark:bg-white/5 text-gray-700 dark:text-gray-300 font-bold text-sm"
                >
                  <span className="flex items-center gap-2">
                    <Search size={16} className="text-indigo-500" /> Search Palette
                  </span>
                  <kbd className="px-2 py-0.5 rounded bg-white dark:bg-white/10 text-xs font-mono font-bold">
                    ⌘K
                  </kbd>
                </button>

                <button
                  onClick={() => {
                    setIsOpen(false);
                    setIsVidOpen(true);
                  }}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3.5 rounded-2xl bg-gradient-to-r from-indigo-500 via-indigo-600 to-violet-600 text-white font-bold text-sm shadow-md cursor-pointer hover:opacity-95 transition-all font-heading"
                >
                  <Sparkles size={16} />
                  Virtual ID Card (VID)
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <VirtualIdCard isOpen={isVidOpen} onClose={() => setIsVidOpen(false)} isDark={isDark} />
      <TerminalOverlay isOpen={isTerminalOpen} onClose={() => setIsTerminalOpen(false)} />
    </>
  );
}
