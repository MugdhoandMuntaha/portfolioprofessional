import { motion } from "framer-motion";
import { Star, Download, ArrowUpRight, Smartphone, Globe, Terminal, Layers } from "lucide-react";

export default function AppCard({ app, onSelectApp }) {
  const getPlatformIcon = (platform) => {
    switch (platform) {
      case "Android APK":
        return <Smartphone size={12} className="text-[#ff7e21]" />;
      case "CLI / Docker":
        return <Terminal size={12} className="text-[#ff7e21]" />;
      case "Web PWA":
        return <Globe size={12} className="text-[#ff7e21]" />;
      default:
        return <Layers size={12} className="text-[#ff7e21]" />;
    }
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      onClick={() => onSelectApp(app)}
      className="group relative flex flex-col justify-between p-6 bg-white dark:bg-[#0f0f0f] border border-black/10 dark:border-white/10 hover:border-[#ff7e21] transition-all duration-300 cursor-pointer h-full"
    >
      <div>
        {/* Top Meta Row */}
        <div className="flex items-center justify-between gap-2 mb-5">
          <span className="inline-flex items-center gap-1.5 font-label text-[10px] uppercase tracking-[0.12em] text-gray-500 dark:text-[#cbcbcb]">
            {getPlatformIcon(app.platform)}
            <span>{app.platform}</span>
          </span>

          {(app.isEditorsChoice || app.featured) && (
            <span className="inline-flex items-center gap-1.5 font-label text-[10px] uppercase tracking-[0.12em] text-[#ff7e21]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ff7e21]" />
              {app.isEditorsChoice ? "Editor's Pick" : "Featured"}
            </span>
          )}
        </div>

        {/* Icon + Title */}
        <div className="flex items-start gap-4 mb-4">
          <div className="shrink-0 w-14 h-14 overflow-hidden bg-[#1a1a1a] border border-black/10 dark:border-white/10">
            {app.iconUrl ? (
              <img
                src={app.iconUrl}
                alt={app.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-[#212121] text-white font-heading text-xl">
                {app.title.charAt(0)}
              </div>
            )}
          </div>

          <div className="flex-1 min-w-0">
            <h4 className="font-heading text-lg font-normal text-gray-950 dark:text-white truncate group-hover:text-[#ff7e21] transition-colors">
              {app.title}
            </h4>
            <p className="font-label text-[11px] uppercase tracking-[0.08em] text-gray-500 dark:text-[#7e7e7e] mt-0.5 truncate">
              {app.category}
            </p>
            <div className="flex items-center gap-3 mt-1.5 text-xs text-gray-600 dark:text-[#cbcbcb]">
              <span className="inline-flex items-center gap-1">
                {app.rating.toFixed(1)} <Star size={11} className="fill-[#ff7e21] text-[#ff7e21]" />
              </span>
              <span className="w-1 h-1 rounded-full bg-white/30" />
              <span className="inline-flex items-center gap-1">
                <Download size={11} className="text-[#ff7e21]" /> {app.downloads}
              </span>
            </div>
          </div>
        </div>

        {/* Tagline */}
        <p className="font-sans text-xs sm:text-sm text-gray-600 dark:text-[#cbcbcb] line-clamp-2 leading-relaxed mb-5">
          {app.tagline || app.description}
        </p>
      </div>

      {/* Footer */}
      <div className="pt-4 border-t border-black/10 dark:border-white/10 flex items-center justify-between text-xs">
        <span className="font-label text-[11px] uppercase tracking-[0.1em] text-gray-500 dark:text-[#7e7e7e]">
          v{app.version} {app.size ? `• ${app.size}` : ""}
        </span>
        <span className="inline-flex items-center gap-1 font-label text-[11px] uppercase tracking-[0.1em] text-gray-950 dark:text-white group-hover:text-[#ff7e21] transition-colors">
          Inspect <ArrowUpRight size={13} className="text-[#ff7e21]" />
        </span>
      </div>
    </motion.div>
  );
}
