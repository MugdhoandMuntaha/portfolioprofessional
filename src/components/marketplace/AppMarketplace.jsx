import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  SlidersHorizontal,
  Sparkles,
  ShoppingBag,
  Download,
  Star,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  Smartphone,
  Globe,
  Terminal,
  Layers,
  ArrowUpDown,
  X,
  Play,
} from "lucide-react";
import { useMarketplaceApps } from "../../hooks/useSupabaseData";
import AppCard from "./AppCard";
import AppDetailModal from "./AppDetailModal";

const CATEGORIES = [
  { id: "all", label: "All Apps" },
  { id: "AI & ML", label: "AI & Machine Learning" },
  { id: "Mobile Apps", label: "Mobile (Android)" },
  { id: "Web Apps", label: "Web Applications" },
  { id: "Dev Tools", label: "Developer & CLI" },
  { id: "Utilities", label: "Utilities & Tools" },
];

const PLATFORMS = [
  { id: "all", label: "All Platforms" },
  { id: "Android APK", label: "Android APK" },
  { id: "Web PWA", label: "Web PWA" },
  { id: "CLI / Docker", label: "CLI / Docker" },
];

export default function AppMarketplace({ initialSelectedSlug = null }) {
  const { apps, loading } = useMarketplaceApps();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedPlatform, setSelectedPlatform] = useState("all");
  const [sortBy, setSortBy] = useState("popular"); // "popular" | "rating" | "newest"
  const [selectedApp, setSelectedApp] = useState(null);

  // Auto select app if deep-linked via slug or query param
  useEffect(() => {
    if (initialSelectedSlug && apps.length > 0) {
      const match = apps.find((a) => a.slug === initialSelectedSlug || a.id === initialSelectedSlug);
      if (match) setSelectedApp(match);
    }
  }, [initialSelectedSlug, apps]);

  // Read URL query param ?app=slug
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const appSlug = params.get("app");
    if (appSlug && apps.length > 0) {
      const match = apps.find((a) => a.slug === appSlug || a.id === appSlug);
      if (match) setSelectedApp(match);
    }
  }, [apps]);

  // Featured apps for Hero Carousel
  const featuredApps = useMemo(() => {
    return apps.filter((a) => a.featured || a.isEditorsChoice);
  }, [apps]);

  const [activeHeroIndex, setActiveHeroIndex] = useState(0);

  useEffect(() => {
    if (featuredApps.length <= 1) return;
    const timer = setInterval(() => {
      setActiveHeroIndex((prev) => (prev + 1) % featuredApps.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [featuredApps]);

  // Filtered & Sorted Apps
  const filteredApps = useMemo(() => {
    return apps
      .filter((app) => {
        const matchesCat =
          selectedCategory === "all" || app.category === selectedCategory;
        const matchesPlatform =
          selectedPlatform === "all" || app.platform === selectedPlatform;
        const matchesSearch =
          !searchQuery.trim() ||
          app.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          app.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
          app.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (app.tags || []).some((t) =>
            t.toLowerCase().includes(searchQuery.toLowerCase())
          );
        return matchesCat && matchesPlatform && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === "rating") {
          return b.rating - a.rating;
        }
        if (sortBy === "newest") {
          return (b.sortOrder ?? 0) - (a.sortOrder ?? 0);
        }
        // Popular
        return (a.sortOrder ?? 0) - (b.sortOrder ?? 0);
      });
  }, [apps, selectedCategory, selectedPlatform, searchQuery, sortBy]);

  const currentFeatured = featuredApps[activeHeroIndex] || apps[0];

  return (
    <div className="w-full space-y-8">
      {/* Google Play Store Top Branding Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-gray-200 dark:border-white/10">
        <div className="flex items-center gap-3.5">
          {/* Play Store Logo Emblem */}
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-500 via-violet-500 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/25 flex-shrink-0">
            <Play size={22} className="fill-white text-white translate-x-0.5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-gray-950 dark:text-white tracking-tight">
                Junaid Play Store
              </h2>
              <span className="px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-mono text-[10px] font-bold uppercase tracking-wider border border-emerald-500/20">
                Official Marketplace
              </span>
            </div>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
              Applications, Mobile APKs, Web PWAs, and AI Models built by Shah Md Al Junaid
            </p>
          </div>
        </div>

        {/* Global Search Input */}
        <div className="relative w-full md:w-80">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search apps, tools, tags..."
            className="w-full pl-10 pr-9 py-2.5 rounded-full bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-xs font-medium text-gray-900 dark:text-white placeholder-gray-400 focus:outline-hidden focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-white"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      {/* Featured Banner Hero (Google Play Spotlight Carousel) */}
      {currentFeatured && !searchQuery && (
        <div className="relative rounded-3xl overflow-hidden border border-gray-200/80 dark:border-white/10 bg-gradient-to-r from-gray-950 via-indigo-950 to-purple-950 text-white shadow-2xl">
          {/* Background Media with Gradient Vignette */}
          {currentFeatured.bannerUrl && (
            <div className="absolute inset-0">
              <img
                src={currentFeatured.bannerUrl}
                alt={currentFeatured.title}
                className="w-full h-full object-cover opacity-30 mix-blend-overlay scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-gray-950 via-gray-950/90 to-transparent" />
            </div>
          )}

          <div className="relative z-10 p-6 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-3 max-w-xl">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-amber-500 text-gray-950 flex items-center gap-1.5 shadow-md">
                  <Sparkles size={12} />
                  Spotlight Showcase
                </span>
                <span className="text-xs font-mono text-gray-300">
                  {currentFeatured.platform} • v{currentFeatured.version}
                </span>
              </div>

              <h3 className="text-2xl sm:text-4xl font-extrabold font-heading text-white tracking-tight">
                {currentFeatured.title}
              </h3>

              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed line-clamp-2">
                {currentFeatured.tagline || currentFeatured.description}
              </p>

              <div className="flex items-center gap-4 text-xs font-semibold text-gray-200 pt-1">
                <div className="flex items-center gap-1">
                  <Star size={14} className="fill-amber-400 text-amber-400" />
                  <span>{currentFeatured.rating.toFixed(1)}</span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <Download size={13} className="text-gray-400" />
                  <span>{currentFeatured.downloads} installs</span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-1 text-emerald-400">
                  <ShieldCheck size={14} />
                  <span>Play Protect Verified</span>
                </div>
              </div>

              <div className="pt-2 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedApp(currentFeatured)}
                  className="px-6 py-2.5 rounded-full text-xs font-bold bg-white text-gray-950 hover:bg-gray-100 active:scale-95 transition-all shadow-lg flex items-center gap-2 cursor-pointer font-heading"
                >
                  <span>Install / View Details</span>
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>

            {/* Squircle Preview Icon Card */}
            <div className="hidden lg:flex flex-col items-center p-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl">
              <div className="w-24 h-24 rounded-2xl overflow-hidden mb-3 shadow-lg border border-white/20">
                <img
                  src={currentFeatured.iconUrl}
                  alt={currentFeatured.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-sm font-bold text-white font-heading">
                {currentFeatured.title}
              </span>
              <span className="text-[11px] text-gray-300">
                {currentFeatured.category}
              </span>
            </div>
          </div>

          {/* Carousel dots */}
          {featuredApps.length > 1 && (
            <div className="absolute bottom-3 right-6 z-20 flex items-center gap-1.5">
              {featuredApps.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveHeroIndex(i)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    activeHeroIndex === i ? "w-6 bg-white" : "bg-white/40"
                  }`}
                  aria-label={`Slide ${i + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Filter Tabs Bar (Category Pills) */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                  isSelected
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/25 dark:bg-indigo-500"
                    : "bg-gray-100 hover:bg-gray-200 dark:bg-white/5 dark:hover:bg-white/10 text-gray-600 dark:text-gray-300"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Secondary Filters (Platforms & Sort) */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          {/* Platform chips */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mr-1">
              Platform:
            </span>
            {PLATFORMS.map((plat) => {
              const isSelected = selectedPlatform === plat.id;
              return (
                <button
                  key={plat.id}
                  onClick={() => setSelectedPlatform(plat.id)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? "bg-gray-900 text-white dark:bg-white dark:text-gray-950 shadow-xs"
                      : "bg-gray-100 hover:bg-gray-200 dark:bg-white/5 dark:hover:bg-white/10 text-gray-500 dark:text-gray-400"
                  }`}
                >
                  {plat.label}
                </button>
              );
            })}
          </div>

          {/* Sort Selector */}
          <div className="flex items-center gap-2">
            <ArrowUpDown size={13} className="text-gray-400" />
            <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">
              Sort:
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-xs font-bold bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-300 rounded-xl px-3 py-1.5 focus:outline-hidden focus:border-indigo-500 cursor-pointer"
            >
              <option value="popular">Most Popular</option>
              <option value="rating">Highest Rated</option>
              <option value="newest">Newest Releases</option>
            </select>
          </div>
        </div>
      </div>

      {/* Grid of Applications */}
      {filteredApps.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredApps.map((app) => (
            <AppCard
              key={app.id}
              app={app}
              onSelectApp={(clickedApp) => setSelectedApp(clickedApp)}
            />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="p-12 text-center rounded-3xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 space-y-3">
          <ShoppingBag size={40} className="mx-auto text-gray-400" />
          <h4 className="text-lg font-bold text-gray-900 dark:text-white">
            No applications match your criteria
          </h4>
          <p className="text-xs text-gray-500 dark:text-gray-400 max-w-sm mx-auto">
            Try adjusting your search keywords or switching category/platform filters.
          </p>
          <button
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("all");
              setSelectedPlatform("all");
            }}
            className="px-4 py-2 rounded-full text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-700 cursor-pointer"
          >
            Clear Filters
          </button>
        </div>
      )}

      {/* App Detail Dialog */}
      <AppDetailModal
        app={selectedApp}
        isOpen={Boolean(selectedApp)}
        onClose={() => setSelectedApp(null)}
      />
    </div>
  );
}
