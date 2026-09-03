import { motion } from "framer-motion";
import { Star, Download, Sparkles, ExternalLink, ShieldCheck, Smartphone, Globe, Terminal, Layers } from "lucide-react";

export default function AppCard({ app, onSelectApp, layout = "grid" }) {
  const getPlatformIcon = (platform) => {
    switch (platform) {
      case "Android APK":
        return <Smartphone size={12} className="text-emerald-500" />;
      case "CLI / Docker":
        return <Terminal size={12} className="text-cyan-500" />;
      case "Web PWA":
        return <Globe size={12} className="text-indigo-500" />;
      default:
        return <Layers size={12} className="text-violet-500" />;
    }
  };

  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.01 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      onClick={() => onSelectApp(app)}
      className="group relative flex flex-col justify-between p-4 sm:p-5 rounded-3xl bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border border-gray-200/70 dark:border-white/10 hover:border-indigo-500/50 dark:hover:border-indigo-500/50 transition-all duration-300 shadow-md hover:shadow-xl hover:shadow-indigo-500/10 cursor-pointer overflow-hidden select-none"
    >
      {/* Subtle hover gradient glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-violet-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

      <div>
        {/* Top Badges & Meta */}
        <div className="flex items-center justify-between gap-2 mb-3.5">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-gray-100 dark:bg-white/5 text-gray-700 dark:text-gray-300 border border-gray-200/50 dark:border-white/5">
            {getPlatformIcon(app.platform)}
            <span>{app.platform}</span>
          </span>

          <div className="flex items-center gap-1.5">
            {app.isEditorsChoice && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30">
                <Sparkles size={10} className="text-amber-500" />
                Choice
              </span>
            )}
            {app.featured && !app.isEditorsChoice && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 border border-indigo-500/30">
                Featured
              </span>
            )}
          </div>
        </div>

        {/* App Icon + Title Header */}
        <div className="flex items-start gap-3.5 mb-3">
          {/* Play Store Squircle Icon */}
          <div className="relative flex-shrink-0 w-16 h-16 sm:w-18 sm:h-18 rounded-2xl overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 border border-gray-200/80 dark:border-white/10 shadow-md group-hover:shadow-indigo-500/20 group-hover:scale-105 transition-all duration-300">
            {app.iconUrl ? (
              <img
                src={app.iconUrl}
                alt={app.title}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-indigo-500 to-violet-600 text-white font-extrabold text-2xl">
                {app.title.charAt(0)}
              </div>
            )}
          </div>

          {/* Title and Category */}
          <div className="flex-1 min-w-0">
            <h4 className="text-base font-bold text-gray-900 dark:text-white font-heading truncate group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
              {app.title}
            </h4>
            <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1.5 truncate">
              {app.category}
            </p>

            {/* Google Play Rating & Downloads Bar */}
            <div className="flex items-center gap-3 text-xs text-gray-600 dark:text-gray-400">
              <div className="flex items-center gap-1 font-semibold text-gray-900 dark:text-white">
                <span>{app.rating.toFixed(1)}</span>
                <Star size={12} className="fill-amber-400 text-amber-400" />
              </div>
              <span className="text-gray-300 dark:text-gray-700">•</span>
              <div className="flex items-center gap-1 font-medium">
                <Download size={11} className="text-gray-400" />
                <span>{app.downloads}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Short Tagline / Description */}
        <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2 leading-relaxed mb-4">
          {app.tagline || app.description}
        </p>

        {/* Feature / Tech Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {(app.tags || []).slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 text-[10px] font-medium rounded-md bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-400"
            >
              {tag}
            </span>
          ))}
          {app.size && (
            <span className="px-2 py-0.5 text-[10px] font-mono font-medium rounded-md bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
              {app.size}
            </span>
          )}
        </div>
      </div>

      {/* Bottom Action Footer (Google Play "Install / Details" Button) */}
      <div className="pt-3 border-t border-gray-100 dark:border-white/5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1 text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
          <ShieldCheck size={14} />
          <span>Verified Safe</span>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelectApp(app);
          }}
          className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white dark:bg-white/10 dark:hover:bg-white/20 dark:text-white transition-all shadow-xs flex items-center gap-1 cursor-pointer"
        >
          <span>View App</span>
          <ExternalLink size={12} />
        </button>
      </div>
    </motion.div>
  );
}
