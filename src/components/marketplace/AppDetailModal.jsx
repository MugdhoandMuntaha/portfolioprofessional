import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Star,
  Download,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  Share2,
  Check,
  Sparkles,
  Smartphone,
  Globe,
  Terminal,
  Layers,
  ChevronRight,
  Info,
  Calendar,
  Tag,
  Lock,
  ThumbsUp,
} from "lucide-react";
import { GithubIcon } from "../ui/Icons";

export default function AppDetailModal({ app, isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState("overview"); // "overview" | "reviews" | "changelog"
  const [selectedScreenshot, setSelectedScreenshot] = useState(null);
  const [copied, setCopied] = useState(false);
  const [installedState, setInstalledState] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        if (selectedScreenshot) {
          setSelectedScreenshot(null);
        } else {
          onClose();
        }
      }
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose, selectedScreenshot]);

  if (!isOpen || !app) return null;

  const handleShare = async () => {
    const url = window.location.origin + `/store?app=${app.slug}`;
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleInstallClick = () => {
    setInstalledState(true);
    if (app.apkUrl && app.platform === "Android APK") {
      window.open(app.apkUrl, "_blank", "noopener,noreferrer");
    } else if (app.liveUrl) {
      window.open(app.liveUrl, "_blank", "noopener,noreferrer");
    } else if (app.githubUrl) {
      window.open(app.githubUrl, "_blank", "noopener,noreferrer");
    }
    setTimeout(() => setInstalledState(false), 3000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/75 backdrop-blur-md transition-opacity"
        />

        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="relative w-full max-w-4xl max-h-[92vh] bg-white dark:bg-gray-950 rounded-3xl border border-gray-200/80 dark:border-white/15 shadow-2xl overflow-y-auto z-10 text-gray-900 dark:text-white"
        >
          {/* Top Sticky Bar */}
          <div className="sticky top-0 z-30 flex items-center justify-between px-6 py-4 bg-white/90 dark:bg-gray-950/90 backdrop-blur-md border-b border-gray-100 dark:border-white/10">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                Play Store Verified • {app.category}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleShare}
                className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 text-gray-600 dark:text-gray-300 transition-colors cursor-pointer"
                title="Share App Link"
              >
                {copied ? <Check size={18} className="text-emerald-500" /> : <Share2 size={18} />}
              </button>

              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 text-gray-600 dark:text-gray-300 transition-colors cursor-pointer"
                aria-label="Close dialog"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-8">
            {/* Header / Hero Row (Google Play App Header Style) */}
            <div className="flex flex-col sm:flex-row sm:items-start gap-6">
              {/* Squircle App Icon */}
              <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-3xl overflow-hidden bg-gradient-to-br from-indigo-500/10 to-violet-500/10 border-2 border-gray-200 dark:border-white/15 shadow-xl flex-shrink-0">
                {app.iconUrl ? (
                  <img
                    src={app.iconUrl}
                    alt={app.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-indigo-500 to-violet-600 text-white text-4xl font-extrabold">
                    {app.title.charAt(0)}
                  </div>
                )}
              </div>

              {/* Title, Developer, Category */}
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <h2 className="text-2xl sm:text-3xl font-bold font-heading text-gray-950 dark:text-white leading-tight">
                    {app.title}
                  </h2>
                  {app.isEditorsChoice && (
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-amber-500/20 text-amber-600 dark:text-amber-400 border border-amber-500/30 flex items-center gap-1">
                      <Sparkles size={11} className="text-amber-500" />
                      Editor's Choice
                    </span>
                  )}
                </div>

                <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 mb-2 flex items-center gap-1.5">
                  <span>Shah Md Al Junaid</span>
                  <CheckCircle2 size={14} className="text-blue-500 fill-blue-500/20" />
                  <span className="text-xs text-gray-400 font-normal">
                    • BAUST CSE &amp; AI Engineer
                  </span>
                </p>

                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed max-w-2xl mb-4">
                  {app.tagline}
                </p>

                {/* Primary Action Buttons */}
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleInstallClick}
                    className="px-7 py-3 rounded-full font-bold text-sm bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white transition-all shadow-lg shadow-indigo-600/30 flex items-center gap-2 cursor-pointer"
                  >
                    {installedState ? (
                      <>
                        <Check size={16} />
                        <span>Launching...</span>
                      </>
                    ) : (
                      <>
                        <Download size={16} />
                        <span>
                          {app.platform === "Android APK" ? "Download APK" : "Install / Open Web"}
                        </span>
                      </>
                    )}
                  </button>

                  {app.githubUrl && (
                    <a
                      href={app.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-3 rounded-full font-semibold text-sm bg-gray-100 hover:bg-gray-200 dark:bg-white/10 dark:hover:bg-white/15 text-gray-800 dark:text-white transition-all flex items-center gap-2 cursor-pointer border border-gray-200/60 dark:border-white/10"
                    >
                      <GithubIcon className="w-4 h-4" />
                      <span>Source Code</span>
                    </a>
                  )}

                  {app.liveUrl && app.platform === "Android APK" && (
                    <a
                      href={app.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-3 rounded-full font-semibold text-sm bg-emerald-50 dark:bg-emerald-500/10 hover:bg-emerald-100 dark:hover:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 transition-all flex items-center gap-1.5 cursor-pointer border border-emerald-500/20"
                    >
                      <ExternalLink size={14} />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Google Play Metrics Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-4 px-5 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-200/50 dark:border-white/5">
              {/* Metric 1: Rating */}
              <div className="flex flex-col items-center justify-center text-center p-2 border-r border-gray-200 dark:border-white/10 last:border-r-0">
                <div className="flex items-center gap-1 text-base font-bold text-gray-900 dark:text-white">
                  <span>{app.rating.toFixed(1)}</span>
                  <Star size={15} className="fill-amber-400 text-amber-400" />
                </div>
                <span className="text-[11px] text-gray-500 dark:text-gray-400">
                  {app.reviewCount} reviews
                </span>
              </div>

              {/* Metric 2: Downloads */}
              <div className="flex flex-col items-center justify-center text-center p-2 sm:border-r border-gray-200 dark:border-white/10 last:border-r-0">
                <span className="text-base font-bold text-gray-900 dark:text-white">
                  {app.downloads}
                </span>
                <span className="text-[11px] text-gray-500 dark:text-gray-400">Downloads</span>
              </div>

              {/* Metric 3: Size */}
              <div className="flex flex-col items-center justify-center text-center p-2 border-r border-gray-200 dark:border-white/10 last:border-r-0">
                <span className="text-base font-bold text-gray-900 dark:text-white">
                  {app.size}
                </span>
                <span className="text-[11px] text-gray-500 dark:text-gray-400">App Size</span>
              </div>

              {/* Metric 4: Content Rating & Safety */}
              <div className="flex flex-col items-center justify-center text-center p-2">
                <span className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-1">
                  <ShieldCheck size={16} className="text-emerald-500" />
                  {app.contentRating || "Everyone"}
                </span>
                <span className="text-[11px] text-gray-500 dark:text-gray-400">Verified Safe</span>
              </div>
            </div>

            {/* Screenshots & Preview Media Carousel */}
            {app.screenshots && app.screenshots.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-base font-bold font-heading text-gray-900 dark:text-white">
                  Screenshots &amp; Interface Previews
                </h3>

                <div className="flex gap-4 overflow-x-auto pb-3 pt-1 scrollbar-thin scrollbar-thumb-indigo-500/20">
                  {app.screenshots.map((src, i) => (
                    <motion.div
                      key={i}
                      whileHover={{ scale: 1.02 }}
                      onClick={() => setSelectedScreenshot(src)}
                      className="relative flex-shrink-0 w-64 sm:w-80 h-44 sm:h-52 rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-800 border border-gray-200/80 dark:border-white/10 shadow-md cursor-zoom-in"
                    >
                      <img
                        src={src}
                        alt={`${app.title} screenshot ${i + 1}`}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/20 hover:bg-transparent transition-colors" />
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* Navigation Tabs (About / Reviews / What's New) */}
            <div className="border-b border-gray-200 dark:border-white/10 flex gap-6">
              {[
                { id: "overview", label: "About This App" },
                { id: "reviews", label: `Ratings & Reviews (${app.reviewCount})` },
                { id: "changelog", label: `What's New (${app.version})` },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`pb-3 text-sm font-bold border-b-2 transition-all cursor-pointer ${
                    activeTab === tab.id
                      ? "border-indigo-600 text-indigo-600 dark:border-indigo-400 dark:text-indigo-400"
                      : "border-transparent text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab 1: About This App */}
            {activeTab === "overview" && (
              <div className="space-y-6">
                <div>
                  <h4 className="text-base font-bold text-gray-900 dark:text-white mb-2">
                    Description
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-line">
                    {app.description}
                  </p>
                </div>

                {/* Key Features Bullet List */}
                {app.features && app.features.length > 0 && (
                  <div>
                    <h4 className="text-base font-bold text-gray-900 dark:text-white mb-3">
                      Key Highlights &amp; Capabilities
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {app.features.map((feat, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-2.5 p-3 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-200/40 dark:border-white/5 text-xs text-gray-700 dark:text-gray-300"
                        >
                          <CheckCircle2 size={16} className="text-emerald-500 flex-shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Data Safety Notice */}
                <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-800 dark:text-emerald-200 space-y-1">
                  <div className="flex items-center gap-2 font-bold text-sm">
                    <Lock size={16} className="text-emerald-500" />
                    <span>Data Safety &amp; Privacy First</span>
                  </div>
                  <p className="text-xs text-emerald-700 dark:text-emerald-300/80 leading-relaxed">
                    Safety starts with understanding how developers collect and share your data. This application does not sell user data to third parties, transmits everything over encrypted TLS/WebSockets, and honors zero-tracking policies.
                  </p>
                </div>
              </div>
            )}

            {/* Tab 2: Ratings & Reviews */}
            {activeTab === "reviews" && (
              <div className="space-y-6">
                {/* Score Summary + Bars */}
                <div className="flex flex-col sm:flex-row items-center gap-8 p-6 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-200/50 dark:border-white/5">
                  <div className="text-center">
                    <div className="text-5xl font-extrabold font-heading text-gray-900 dark:text-white">
                      {app.rating.toFixed(1)}
                    </div>
                    <div className="flex items-center justify-center gap-1 my-1.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} size={16} className="fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {app.reviewCount} total ratings
                    </p>
                  </div>

                  {/* 5-star Bars */}
                  <div className="flex-1 w-full space-y-1.5">
                    {[
                      { star: 5, pct: "86%" },
                      { star: 4, pct: "11%" },
                      { star: 3, pct: "2%" },
                      { star: 2, pct: "1%" },
                      { star: 1, pct: "0%" },
                    ].map((row) => (
                      <div key={row.star} className="flex items-center gap-2 text-xs font-medium text-gray-500">
                        <span className="w-3 text-right">{row.star}</span>
                        <div className="flex-1 h-2 rounded-full bg-gray-200 dark:bg-white/10 overflow-hidden">
                          <div
                            className="h-full bg-indigo-500 rounded-full"
                            style={{ width: row.pct }}
                          />
                        </div>
                        <span className="w-8 text-right text-[11px]">{row.pct}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* User Reviews List */}
                <div className="space-y-4">
                  {(app.reviews || []).map((rev, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-200/50 dark:border-white/5 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-white font-bold flex items-center justify-center text-xs">
                            {rev.user.charAt(0)}
                          </div>
                          <div>
                            <p className="text-xs font-bold text-gray-900 dark:text-white">
                              {rev.user}
                            </p>
                            <div className="flex items-center gap-1">
                              {[...Array(rev.rating)].map((_, idx) => (
                                <Star key={idx} size={11} className="fill-amber-400 text-amber-400" />
                              ))}
                            </div>
                          </div>
                        </div>
                        <span className="text-[11px] text-gray-400">{rev.date}</span>
                      </div>
                      <p className="text-xs text-gray-700 dark:text-gray-300 leading-relaxed">
                        {rev.comment}
                      </p>
                      <div className="pt-1 flex items-center gap-2 text-[11px] text-gray-400">
                        <ThumbsUp size={12} />
                        <span>Helpful review</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab 3: What's New & Changelog */}
            {activeTab === "changelog" && (
              <div className="space-y-4">
                <div className="p-5 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-200/50 dark:border-white/5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-xs font-mono font-bold">
                      Version {app.changelog?.version || app.version}
                    </span>
                    <span className="text-xs text-gray-400 flex items-center gap-1">
                      <Calendar size={13} />
                      {app.changelog?.date || "Recent release"}
                    </span>
                  </div>

                  <ul className="space-y-2 text-xs text-gray-600 dark:text-gray-300 list-disc list-inside">
                    {(app.changelog?.notes || ["Continuous performance improvements and bug fixes"]).map(
                      (note, idx) => (
                        <li key={idx} className="leading-relaxed">
                          {note}
                        </li>
                      )
                    )}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Lightbox for screenshots */}
      {selectedScreenshot && (
        <div
          className="fixed inset-0 z-[60] bg-black/90 flex items-center justify-center p-4 cursor-pointer"
          onClick={() => setSelectedScreenshot(null)}
        >
          <motion.img
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            src={selectedScreenshot}
            alt="Enlarged screenshot"
            className="max-w-full max-h-[90vh] rounded-2xl object-contain shadow-2xl border border-white/20"
          />
        </div>
      )}
    </AnimatePresence>
  );
}
