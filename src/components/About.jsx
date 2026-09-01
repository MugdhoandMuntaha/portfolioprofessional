import { motion } from "framer-motion";
import { GraduationCap, Target, Heart, MapPin, Sparkles, Quote, Globe, Languages, Building2, ExternalLink } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import ScrollReveal from "./ui/ScrollReveal";
import { usePersonalInfo } from "../hooks/useSupabaseData";
import { SectionSkeleton } from "./ui/LoadingSkeleton";
import { useMadMode } from "../hooks/useMadMode";
import RealtimeVisitorMap from "./ui/RealtimeVisitorMap";
import BigOPlayground from "./ui/BigOPlayground";

export default function About() {
  const { data: personal, loading } = usePersonalInfo();
  const { isMadMode } = useMadMode();

  if (loading) {
    return (
      <section
        id="about"
        aria-labelledby="about-heading"
        className="py-24 md:py-32 bg-white dark:bg-gray-950 relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <SectionSkeleton type="default" />
        </div>
      </section>
    );
  }

  if (!personal) {
    return null;
  }

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-24 md:py-32 bg-white dark:bg-gray-950 relative overflow-hidden"
    >
      {/* Mesh glow backdrops */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-indigo-500/10 via-violet-500/5 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-pink-500/10 via-indigo-500/5 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          id="about-heading"
          title="About Me"
          subtitle="Get to know me, my academic background, and what drives my passion for technology"
        />

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">

          {/* ==================== CARD 1: BIO & PHILOSOPHY (7 cols) ==================== */}
          <div className="lg:col-span-7 flex flex-col justify-between p-7 sm:p-8 rounded-3xl bg-white/80 dark:bg-white/5 backdrop-blur-xl border border-gray-200/60 dark:border-white/10 shadow-xl hover:shadow-2xl hover:border-indigo-500/40 transition-all duration-500 group relative overflow-hidden">
            {/* Top ambient glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />

            <div className="space-y-5 relative z-10">
              <div className="flex items-center justify-between">
                <span className="px-3.5 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 text-xs font-extrabold uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles size={12} className="animate-pulse" /> Engineering Philosophy
                </span>
                <Quote size={28} className="text-indigo-400/40 dark:text-indigo-400/20" />
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white leading-snug font-heading">
                Architecting Intelligent Systems at the Intersection of AI & Web Engineering
              </h3>

              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed">
                {personal.bio}
              </p>

              {/* Quick Stat Pill Indicators */}
              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="p-3.5 rounded-2xl bg-indigo-500/5 dark:bg-white/5 border border-indigo-500/10 dark:border-white/5 text-center">
                  <p className="text-lg sm:text-xl font-extrabold text-indigo-600 dark:text-indigo-400 font-mono">5+ Yrs</p>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">Development</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-violet-500/5 dark:bg-white/5 border border-violet-500/10 dark:border-white/5 text-center">
                  <p className="text-lg sm:text-xl font-extrabold text-violet-600 dark:text-violet-400 font-mono">3.85</p>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">Current GPA</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-pink-500/5 dark:bg-white/5 border border-pink-500/10 dark:border-white/5 text-center">
                  <p className="text-lg sm:text-xl font-extrabold text-pink-600 dark:text-pink-400 font-mono">15+</p>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">AI/ML Models</p>
                </div>
              </div>
            </div>
          </div>

          {/* ==================== CARD 2: LOCATION & MAP WIDGET (5 cols) ==================== */}
          <div className="lg:col-span-5 p-7 rounded-3xl bg-white/80 dark:bg-white/5 backdrop-blur-xl border border-gray-200/60 dark:border-white/10 shadow-xl hover:shadow-2xl hover:border-violet-500/40 transition-all duration-500 group relative overflow-hidden flex flex-col">
            <div className="flex flex-col h-full space-y-4 relative z-10">
              <div className="flex items-center justify-between shrink-0">
                <span className="px-3 py-1 rounded-full bg-violet-500/10 text-violet-600 dark:text-violet-400 border border-violet-500/20 text-xs font-bold flex items-center gap-1.5">
                  <MapPin size={12} /> Base Location
                </span>
                <span className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-500 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                  Available for Roles
                </span>
              </div>

              {/* Embedded Interactive Location Map Frame (Expands dynamically to fill 100% vertical height!) */}
              <div className="relative flex-1 min-h-[220px] w-full rounded-2xl overflow-hidden border border-gray-200 dark:border-white/10 bg-gray-900 group/map">
                {personal.location && (
                  <iframe
                    title="Location Map"
                    src={`https://maps.google.com/maps?q=${encodeURIComponent(
                      personal.location
                    )}&t=&z=10&ie=UTF8&iwloc=&output=embed`}
                    className="absolute inset-0 w-full h-full border-0 grayscale dark:invert dark:opacity-80 transition-all duration-700 group-hover/map:grayscale-0 dark:group-hover/map:invert-0 dark:group-hover/map:opacity-100"
                    allowFullScreen
                    loading="lazy"
                  />
                )}
                {/* Location Overlay Pill */}
                <div className="absolute bottom-3 left-3 right-3 p-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-white/20 text-white flex items-center justify-between text-xs font-bold shadow-lg">
                  <span className="flex items-center gap-1.5">
                    <MapPin size={14} className="text-indigo-400" />
                    {personal.location}
                  </span>
                  <span className="text-[10px] text-gray-400 font-mono">25.7439° N, 89.2752° E</span>
                </div>
              </div>

              {/* Location Intelligence Sub-grid (Shrink-0) */}
              <div className="grid grid-cols-2 gap-2.5 text-xs shrink-0">
                <div className="p-3 rounded-2xl bg-gray-100 dark:bg-white/5 border border-gray-200/60 dark:border-white/10 flex items-center gap-2">
                  <Globe size={15} className="text-indigo-500 shrink-0" />
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Timezone</p>
                    <p className="font-bold text-gray-900 dark:text-gray-200">GMT+6 (Asia/Dhaka)</p>
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-gray-100 dark:bg-white/5 border border-gray-200/60 dark:border-white/10 flex items-center gap-2">
                  <Languages size={15} className="text-violet-500 shrink-0" />
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Languages</p>
                    <p className="font-bold text-gray-900 dark:text-gray-200">English, Bengali</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ==================== CARD 3: EDUCATION & ACADEMIC MILESTONE (6 cols) ==================== */}
          <div className="lg:col-span-6 p-7 sm:p-8 rounded-3xl bg-white/80 dark:bg-white/5 backdrop-blur-xl border border-gray-200/60 dark:border-white/10 shadow-xl hover:shadow-2xl hover:border-indigo-500/40 transition-all duration-500 group relative">
            <div className="flex items-start gap-4">
              <div className="p-3.5 rounded-2xl bg-indigo-500/10 text-indigo-500 border border-indigo-500/20 group-hover:scale-110 transition-transform">
                <GraduationCap size={28} />
              </div>
              <div className="space-y-2 flex-1">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <span className="text-xs font-extrabold uppercase tracking-widest text-indigo-500 dark:text-indigo-400 font-mono">
                    Academic Milestone
                  </span>
                  <span className="px-3 py-1 text-xs font-extrabold rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                    GPA: {personal.education.gpa}
                  </span>
                </div>

                <h4 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white font-heading">
                  {personal.education.degree}
                </h4>

                <p className="text-sm font-medium text-gray-600 dark:text-gray-300">
                  {personal.education.university?.includes("BAUST")
                    ? personal.education.university
                    : `${personal.education.university} (BAUST)`}
                </p>

                <p className="text-xs font-mono text-gray-500 dark:text-gray-400">
                  Timeline: {personal.education.year}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  <span className="px-2.5 py-1 text-[10px] font-bold rounded-lg bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 border border-indigo-500/30">
                    BAUST CSE
                  </span>
                  <span className="px-2.5 py-1 text-[10px] font-bold rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 border border-indigo-500/20">
                    AI & Machine Learning
                  </span>
                  <span className="px-2.5 py-1 text-[10px] font-bold rounded-lg bg-violet-500/10 text-violet-600 dark:text-violet-300 border border-violet-500/20">
                    Cybersecurity
                  </span>
                  <span className="px-2.5 py-1 text-[10px] font-bold rounded-lg bg-pink-500/10 text-pink-600 dark:text-pink-300 border border-pink-500/20">
                    Full-Stack Web Systems
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* ==================== CARD 4: CAREER VISION & MISSION (6 cols) ==================== */}
          <div className="lg:col-span-6 p-7 sm:p-8 rounded-3xl bg-white/80 dark:bg-white/5 backdrop-blur-xl border border-gray-200/60 dark:border-white/10 shadow-xl hover:shadow-2xl hover:border-violet-500/40 transition-all duration-500 group relative flex flex-col justify-between">
            <div className="flex items-start gap-4">
              <div className="p-3.5 rounded-2xl bg-violet-500/10 text-violet-500 border border-violet-500/20 group-hover:scale-110 transition-transform">
                <Target size={28} />
              </div>
              <div className="space-y-2 flex-1">
                <span className="text-xs font-extrabold uppercase tracking-widest text-violet-500 dark:text-violet-400 font-mono">
                  Career Mission & Vision
                </span>

                <h4 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-indigo-500 via-violet-500 to-pink-500 bg-clip-text text-transparent font-heading">
                  "{personal.careerGoals}"
                </h4>

                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed pt-1">
                  Dedicated to building production-grade software that bridges complex theoretical research with intuitive, performant user interfaces.
                </p>
              </div>
            </div>
          </div>

          {/* ==================== CARD 5: CORE INTERESTS & PASSIONS (12 cols) ==================== */}
          <div className="lg:col-span-12 p-7 sm:p-8 rounded-3xl bg-white/80 dark:bg-white/5 backdrop-blur-xl border border-gray-200/60 dark:border-white/10 shadow-xl hover:shadow-2xl hover:border-pink-500/40 transition-all duration-500 group relative">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-pink-500/10 text-pink-500 border border-pink-500/20 group-hover:scale-110 transition-transform">
                  <Heart size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-gray-900 dark:text-white font-heading">
                    Core Technical Interests & Specializations
                  </h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Domains where I continuously innovate and engineer solutions
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {personal.interests.map((interest, i) => (
                <motion.span
                  key={interest}
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="px-4 py-2 text-xs font-bold rounded-2xl bg-gray-100 dark:bg-white/10 text-gray-800 dark:text-gray-200 border border-gray-200/80 dark:border-white/15 hover:border-indigo-500 dark:hover:border-indigo-400 transition-all shadow-sm cursor-default flex items-center gap-2"
                >
                  <Sparkles size={12} className="text-indigo-500" />
                  {interest}
                </motion.span>
              ))}
            </div>
          </div>

          {/* MAD Mode Telemetry & Big-O Playground Widgets */}
          {isMadMode && (
            <div className="lg:col-span-12 space-y-6">
              <RealtimeVisitorMap />
              <BigOPlayground />
            </div>
          )}

        </div>
      </div>
    </section>
  );
}
