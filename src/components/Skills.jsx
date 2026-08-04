import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code2,
  Layout,
  Server,
  Wrench,
  Brain,
  ShieldCheck,
  Cloud,
  Cpu,
  Flame,
  Sparkles,
  Zap,
  Globe,
  Database,
  Lock,
  Boxes,
  Terminal,
  CheckCircle2,
  Layers,
  Award,
} from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import ScrollReveal from "./ui/ScrollReveal";
import { useSkills } from "../hooks/useSupabaseData";
import { SectionSkeleton } from "./ui/LoadingSkeleton";

const categoryIconMap = {
  Code2: Code2,
  Layout: Layout,
  Server: Server,
  Wrench: Wrench,
  Brain: Brain,
  ShieldCheck: ShieldCheck,
  Cloud: Cloud,
  Cpu: Cpu,
  Flame: Flame,
  Globe: Globe,
};

// Skill-specific gradient palettes
const gradientPairs = [
  { start: "#6366f1", end: "#a855f7", text: "text-indigo-400", border: "hover:border-indigo-500/50", glow: "hover:shadow-indigo-500/20" }, // Indigo -> Purple
  { start: "#3b82f6", end: "#06b6d4", text: "text-cyan-400", border: "hover:border-cyan-500/50", glow: "hover:shadow-cyan-500/20" },     // Blue -> Cyan
  { start: "#10b981", end: "#14b8a6", text: "text-emerald-400", border: "hover:border-emerald-500/50", glow: "hover:shadow-emerald-500/20" }, // Emerald -> Teal
  { start: "#f59e0b", end: "#ef4444", text: "text-amber-400", border: "hover:border-amber-500/50", glow: "hover:shadow-amber-500/20" },   // Amber -> Red
  { start: "#ec4899", end: "#8b5cf6", text: "text-pink-400", border: "hover:border-pink-500/50", glow: "hover:shadow-pink-500/20" },    // Pink -> Violet
  { start: "#8b5cf6", end: "#6366f1", text: "text-violet-400", border: "hover:border-violet-500/50", glow: "hover:shadow-violet-500/20" }, // Violet -> Indigo
];

function getLevelBadge(level) {
  if (level >= 90) return { label: "Master", color: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30" };
  if (level >= 82) return { label: "Expert", color: "bg-indigo-500/10 text-indigo-400 border-indigo-500/30" };
  if (level >= 75) return { label: "Advanced", color: "bg-cyan-500/10 text-cyan-400 border-cyan-500/30" };
  return { label: "Proficient", color: "bg-violet-500/10 text-violet-400 border-violet-500/30" };
}

function SkillCard({ skill, index }) {
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (skill.level / 100) * circumference;

  const palette = gradientPairs[index % gradientPairs.length];
  const gradientId = `skillGradient-${skill.name.replace(/[^a-zA-Z0-9]/g, "")}-${index}`;
  const badge = getLevelBadge(skill.level);

  return (
    <motion.div
      initial={{ opacity: 0, y: 25, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -15, scale: 0.95 }}
      transition={{ duration: 0.35, delay: index * 0.04 }}
      whileHover={{ y: -6, scale: 1.03 }}
      className={`group relative flex flex-col items-center p-6 rounded-3xl bg-white/80 dark:bg-white/5 backdrop-blur-xl border border-gray-200/60 dark:border-white/10 ${palette.border} transition-all duration-300 shadow-xl shadow-black/5 hover:shadow-2xl ${palette.glow}`}
    >
      {/* Ambient background glow on hover */}
      <div
        className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl pointer-events-none -z-10"
        style={{
          background: `radial-gradient(circle at center, ${palette.start}15 0%, transparent 70%)`,
        }}
      />

      {/* Top Level Badge */}
      <div className="w-full flex items-center justify-between mb-3 text-[10px] font-bold">
        <span className={`px-2 py-0.5 rounded-full border ${badge.color} uppercase tracking-wider`}>
          {badge.label}
        </span>
        <Sparkles size={12} className={`${palette.text} opacity-0 group-hover:opacity-100 transition-opacity`} />
      </div>

      {/* Circular Progress Ring */}
      <div className="relative w-22 h-22 my-2">
        <svg className="w-full h-full transform -rotate-90 drop-shadow-md" viewBox="0 0 88 88">
          {/* Track Circle */}
          <circle
            cx="44"
            cy="44"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="5"
            className="text-gray-100 dark:text-white/10"
          />
          {/* Dynamic Progress Circle */}
          <motion.circle
            cx="44"
            cy="44"
            r={radius}
            fill="none"
            stroke={`url(#${gradientId})`}
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            whileInView={{ strokeDashoffset }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: index * 0.05, ease: "easeOut" }}
          />
          <defs>
            <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={palette.start} />
              <stop offset="100%" stopColor={palette.end} />
            </linearGradient>
          </defs>
        </svg>

        {/* Center Percentage Display */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-base font-extrabold text-gray-900 dark:text-white tracking-tight font-mono">
            {skill.level}%
          </span>
        </div>
      </div>

      {/* Skill Name */}
      <h4 className="text-xs md:text-sm font-bold text-gray-800 dark:text-gray-100 text-center mt-2 group-hover:text-indigo-500 dark:group-hover:text-indigo-400 transition-colors font-heading leading-tight">
        {skill.name}
      </h4>
    </motion.div>
  );
}

export default function Skills() {
  const { categories: skillCategories, loading } = useSkills();
  const [activeCategory, setActiveCategory] = useState(null);

  useEffect(() => {
    if (skillCategories && skillCategories.length > 0 && !activeCategory) {
      setActiveCategory(skillCategories[0].id);
    }
  }, [skillCategories, activeCategory]);

  if (loading) {
    return (
      <section
        id="skills"
        className="py-24 md:py-32 bg-gray-50 dark:bg-gray-900/50 relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <SectionSkeleton type="skills" />
        </div>
      </section>
    );
  }

  if (!skillCategories || skillCategories.length === 0) {
    return null;
  }

  const currentCategory = skillCategories.find((c) => c.id === activeCategory) || skillCategories[0];

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-24 md:py-32 bg-gray-50 dark:bg-gray-900/50 relative overflow-hidden"
    >
      {/* Dynamic Background Mesh Gradients */}
      <div className="absolute top-1/3 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-indigo-500/10 via-violet-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 translate-x-1/2 translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-l from-pink-500/10 via-cyan-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          id="skills-heading"
          title="Skills & Expertise"
          subtitle="A comprehensive overview of tools, frameworks, security protocols, and machine learning architectures I engineer with"
        />

        {/* Feature Highlight Pills */}
        <ScrollReveal className="mb-10 flex flex-wrap items-center justify-center gap-3 text-xs font-semibold text-gray-500 dark:text-gray-400">
          <span className="px-3.5 py-1.5 rounded-full bg-white dark:bg-white/5 border border-gray-200/60 dark:border-white/10 flex items-center gap-1.5 shadow-xs">
            <Zap size={14} className="text-amber-500" /> High-Performance Full Stack
          </span>
          <span className="px-3.5 py-1.5 rounded-full bg-white dark:bg-white/5 border border-gray-200/60 dark:border-white/10 flex items-center gap-1.5 shadow-xs">
            <Brain size={14} className="text-violet-500" /> Deep Learning & Computer Vision
          </span>
          <span className="px-3.5 py-1.5 rounded-full bg-white dark:bg-white/5 border border-gray-200/60 dark:border-white/10 flex items-center gap-1.5 shadow-xs">
            <ShieldCheck size={14} className="text-emerald-500" /> Zero-Trust Security & Cryptography
          </span>
        </ScrollReveal>

        {/* Category Tabs Bar */}
        <ScrollReveal>
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
            {skillCategories.map((category) => {
              // Try to map icon, fallback to default
              let Icon = categoryIconMap[category.icon];
              if (!Icon) {
                const lowerTitle = category.title.toLowerCase();
                if (lowerTitle.includes("ai") || lowerTitle.includes("intelligence") || lowerTitle.includes("data")) Icon = Brain;
                else if (lowerTitle.includes("cyber") || lowerTitle.includes("security")) Icon = ShieldCheck;
                else if (lowerTitle.includes("cloud") || lowerTitle.includes("devops") || lowerTitle.includes("infra")) Icon = Cloud;
                else if (lowerTitle.includes("hardware") || lowerTitle.includes("iot")) Icon = Cpu;
                else if (lowerTitle.includes("game") || lowerTitle.includes("graphics")) Icon = Flame;
                else Icon = Code2;
              }

              const isActive = activeCategory === category.id;

              return (
                <motion.button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  whileTap={{ scale: 0.95 }}
                  className={`relative flex items-center gap-2 px-5 py-3 rounded-2xl text-xs md:text-sm font-bold transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "text-white shadow-lg shadow-indigo-500/25"
                      : "text-gray-600 dark:text-gray-400 bg-white/80 dark:bg-white/5 border border-gray-200/60 dark:border-white/10 hover:bg-gray-100 dark:hover:bg-white/10 hover:border-indigo-300 dark:hover:border-indigo-500/30"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="skillActiveTab"
                      className="absolute inset-0 bg-gradient-to-r from-indigo-600 via-violet-600 to-pink-600 rounded-2xl"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    <Icon size={16} />
                    {category.title}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Skills Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5"
          >
            {currentCategory?.skills.map((skill, index) => (
              <SkillCard key={skill.name} skill={skill} index={index} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
