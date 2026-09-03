import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Play, Sun, Moon, Palette, ShieldCheck } from "lucide-react";
import AppMarketplace from "../components/marketplace/AppMarketplace";
import { useDarkMode } from "../hooks/useDarkMode";
import { useTheme, themes } from "../hooks/useTheme";

export default function StorePage({ isDark, toggle }) {
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    document.title = "Junaid Play Store — Software & Application Marketplace | Shah Md Al Junaid";
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <div className="min-h-screen flex flex-col justify-between bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white transition-colors duration-300">
      {/* Top Play Store Header */}
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-gray-950/80 backdrop-blur-xl border-b border-gray-200/70 dark:border-white/10 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Left: Back to Portfolio & Store Branding */}
          <div className="flex items-center gap-3 sm:gap-4">
            <Link
              to="/"
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 text-gray-600 dark:text-gray-300 transition-colors flex items-center gap-1 text-xs font-bold"
              title="Return to Portfolio Homepage"
            >
              <ArrowLeft size={18} />
              <span className="hidden sm:inline">Portfolio</span>
            </Link>

            <div className="h-5 w-px bg-gray-200 dark:bg-white/10" />

            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-500 to-pink-500 flex items-center justify-center shadow-sm">
                <Play size={14} className="fill-white text-white translate-x-0.5" />
              </div>
              <span className="text-base sm:text-lg font-bold font-heading text-gray-900 dark:text-white tracking-tight">
                Play Store
              </span>
            </div>
          </div>

          {/* Right: Controls & Toggles */}
          <div className="flex items-center gap-2">
            <Link
              to="/#contact"
              className="hidden sm:inline-flex px-3 py-1.5 rounded-full text-xs font-semibold bg-gray-100 dark:bg-white/10 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-white/20 transition-colors"
            >
              Request Custom App
            </Link>

            {/* Dark mode button */}
            {toggle && (
              <button
                type="button"
                onClick={toggle}
                className="p-2 rounded-xl bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-white/20 transition-colors cursor-pointer"
                aria-label="Toggle dark mode"
              >
                {isDark ? <Sun size={16} /> : <Moon size={16} />}
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Marketplace Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <AppMarketplace />
      </main>

      {/* Store Footer */}
      <footer className="border-t border-gray-200 dark:border-white/10 bg-white/50 dark:bg-gray-950/50 py-8 text-center text-xs text-gray-500 dark:text-gray-400">
        <div className="max-w-7xl mx-auto px-4 space-y-2">
          <p className="font-semibold text-gray-700 dark:text-gray-300">
            Junaid Play Store • Application Marketplace
          </p>
          <p>
            Curated, built, and maintained by Shah Md Al Junaid (Mugdho) • CSE at Bangladesh Army University of Science and Technology (BAUST)
          </p>
          <div className="pt-2 flex items-center justify-center gap-4 text-indigo-600 dark:text-indigo-400">
            <Link to="/" className="hover:underline">Portfolio Home</Link>
            <span>•</span>
            <a href="https://github.com/MugdhoandMuntaha" target="_blank" rel="noopener noreferrer" className="hover:underline">GitHub</a>
            <span>•</span>
            <Link to="/admin/apps" className="hover:underline text-gray-400">Admin Portal</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
