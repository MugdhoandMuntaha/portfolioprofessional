import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import GleamyButton from "./ui/GleamyButton";
import ScrollReveal from "./ui/ScrollReveal";
import { useMarketplaceApps } from "../hooks/useSupabaseData";
import AppCard from "./marketplace/AppCard";
import AppDetailModal from "./marketplace/AppDetailModal";

export default function AppMarketplaceSection() {
  const { apps } = useMarketplaceApps();
  const [selectedApp, setSelectedApp] = useState(null);

  const previewApps = apps.slice(0, 6);

  return (
    <section
      id="apps"
      className="relative py-24 md:py-32 bg-[#f3f3f3] dark:bg-[#080808] text-gray-950 dark:text-white border-t border-black/5 dark:border-white/5 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:pl-[180px] lg:pr-16 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeading
            title="App Marketplace"
            subtitle="Production-ready software, Android APKs, Web PWAs, and AI tools engineered and published for real-world deployment."
            align="left"
          />

          <Link
            to="/store"
            className="inline-flex items-center gap-2 font-label text-xs uppercase tracking-[0.14em] px-6 py-3 bg-[#ff7e21] text-black font-medium hover:bg-gray-950 hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors cursor-pointer self-start md:mb-16 shrink-0"
          >
            <span>Open Full Store</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* Apps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {previewApps.map((app, idx) => (
            <ScrollReveal key={app.id} direction="up" delay={idx * 0.06}>
              <AppCard
                app={app}
                onSelectApp={(clicked) => setSelectedApp(clicked)}
              />
            </ScrollReveal>
          ))}
        </div>

        {/* Editorial Banner CTA */}
        <div className="pt-10 border-t border-black/10 dark:border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <h4 className="font-heading text-xl sm:text-2xl font-normal text-gray-950 dark:text-white">
              Need a custom software application built?
            </h4>
            <p className="text-sm text-gray-600 dark:text-[#cbcbcb]">
              From Android mobile apps to AI pipelines and cloud backends, let&apos;s build something remarkable.
            </p>
          </div>

          <GleamyButton href="#contact">Get in touch</GleamyButton>
        </div>
      </div>

      <AppDetailModal
        app={selectedApp}
        isOpen={Boolean(selectedApp)}
        onClose={() => setSelectedApp(null)}
      />
    </section>
  );
}
