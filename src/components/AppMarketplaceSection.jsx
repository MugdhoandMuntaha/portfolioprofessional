import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Play, Sparkles, ArrowRight, ExternalLink } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import ScrollReveal from "./ui/ScrollReveal";
import { useMarketplaceApps } from "../hooks/useSupabaseData";
import AppCard from "./marketplace/AppCard";
import AppDetailModal from "./marketplace/AppDetailModal";

export default function AppMarketplaceSection() {
  const { apps } = useMarketplaceApps();
  const [selectedApp, setSelectedApp] = useState(null);

  // Take top 3-6 featured/prominent apps for the home section
  const previewApps = apps.slice(0, 6);

  return (
    <section id="apps" className="py-20 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-indigo-500/10 via-purple-500/5 to-pink-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 mb-3">
              <Play size={12} className="fill-indigo-500" />
              <span>APP MARKETPLACE</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading text-gray-950 dark:text-white tracking-tight">
              Applications &amp; Play Store
            </h2>
            <p className="mt-2 text-sm sm:text-base text-gray-600 dark:text-gray-300 max-w-2xl">
              Explore production-ready software, Android APKs, Web PWAs, and AI engines architected and deployed by Shah Md Al Junaid.
            </p>
          </div>

          <Link
            to="/store"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white transition-all shadow-md shadow-indigo-500/20 cursor-pointer self-start md:self-end font-heading"
          >
            <span>Open Full Play Store</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* Apps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {previewApps.map((app, idx) => (
            <ScrollReveal key={app.id} direction="up" delay={idx * 0.08}>
              <AppCard
                app={app}
                onSelectApp={(clicked) => setSelectedApp(clicked)}
              />
            </ScrollReveal>
          ))}
        </div>

        {/* Banner CTA */}
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-indigo-900/40 via-violet-900/40 to-purple-900/40 border border-indigo-500/30 backdrop-blur-xl flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="space-y-1">
            <h4 className="text-lg font-bold text-white font-heading flex items-center justify-center sm:justify-start gap-2">
              <Sparkles size={18} className="text-amber-400" />
              <span>Need a custom software application built?</span>
            </h4>
            <p className="text-xs sm:text-sm text-gray-300">
              From Android mobile apps to AI pipelines and cloud backends, get in touch for collaboration.
            </p>
          </div>

          <a
            href="#contact"
            className="px-6 py-2.5 rounded-full text-xs font-bold bg-white text-gray-950 hover:bg-gray-100 transition-all shadow-lg flex-shrink-0 cursor-pointer"
          >
            Get In Touch
          </a>
        </div>
      </div>

      {/* Detail Modal */}
      <AppDetailModal
        app={selectedApp}
        isOpen={Boolean(selectedApp)}
        onClose={() => setSelectedApp(null)}
      />
    </section>
  );
}
