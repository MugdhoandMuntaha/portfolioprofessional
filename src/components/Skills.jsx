import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "./ui/SectionHeading";
import GleamyButton from "./ui/GleamyButton";
import { useSkills } from "../hooks/useSupabaseData";

/**
 * Editorial Services & Technical Expertise section directly mirroring
 * Figma frame 1:257 ("Services"):
 * - Giant outlined "S" watermark
 * - 3-column typographic layout with clean descriptions & "Know more" CTAs
 * - Dynamic Supabase skill bars reveal seamlessly underneath when available
 * - Giant faint outlined background text "THE CRE8TIVE" / "THE ENGINEER"
 */
const CORE_SERVICES = [
  {
    id: "ai",
    title: "AI & ML Systems.",
    description:
      "Architecting deep learning transformers, medical imaging U-Nets, RAG semantic search pipelines, and production-ready inference APIs built for speed and accuracy.",
    stack: [
      { name: "PyTorch / TensorFlow", level: 92 },
      { name: "Computer Vision (U-Net / OpenCV)", level: 88 },
      { name: "LangChain & Vector RAG", level: 86 },
      { name: "Python & FastAPI Inference", level: 94 },
    ],
  },
  {
    id: "tech",
    title: "Full-Stack Tech.",
    description:
      "Building responsive, resilient web platforms and mobile applications from pixel-accurate React interfaces to scalable PostgreSQL, Supabase, and Node.js edge backends.",
    stack: [
      { name: "React / Next.js / Vite", level: 95 },
      { name: "TypeScript & Node.js", level: 90 },
      { name: "Tailwind CSS & Motion", level: 93 },
      { name: "PostgreSQL & Supabase", level: 89 },
    ],
  },
  {
    id: "security",
    title: "Security & UX.",
    description:
      "Combining zero-trust defense, adversarial robustness, and clean human-centered design systems to ship software that feels effortless and stays hardened against threats.",
    stack: [
      { name: "Zero-Trust & OAuth2 / JWT", level: 87 },
      { name: "Malware & Threat Analysis", level: 84 },
      { name: "Figma & Design Systems", level: 90 },
      { name: "Docker & CI/CD Pipelines", level: 85 },
    ],
  },
];

export default function Skills() {
  const { categories: skillCategories } = useSkills();
  const [activeServiceId, setActiveServiceId] = useState("ai");

  const activeService =
    CORE_SERVICES.find((s) => s.id === activeServiceId) || CORE_SERVICES[0];

  const hasRemoteSkills = skillCategories && skillCategories.length > 0;

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative py-28 md:py-36 bg-[#fafafa] dark:bg-black text-gray-950 dark:text-white overflow-hidden border-t border-black/5 dark:border-white/5"
    >
      {/* Ambient radial glow */}
      <div className="absolute inset-0 gleamy-radial-glow pointer-events-none" />

      {/* Giant faint outlined bottom banner typography matching Figma 1:349 */}
      <span
        aria-hidden="true"
        className="pointer-events-none select-none hidden sm:block absolute -bottom-10 left-0 right-0 whitespace-nowrap font-heading font-bold uppercase text-[110px] md:text-[150px] lg:text-[190px] leading-none tracking-[0.02em] gleamy-outline-text-strong"
      >
        THE CRE8TIVE ENGINEER
      </span>

      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:pl-[180px] lg:pr-16 relative z-10">
        <SectionHeading id="skills-heading" title="Services" align="left" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Watermark Letter "S" (Figma Node 1:346) */}
          <div className="hidden lg:flex lg:col-span-3 items-start">
            <span
              aria-hidden="true"
              className="font-heading font-normal text-[320px] xl:text-[390px] leading-[0.8] gleamy-outline-text select-none -ml-4 -mt-6"
            >
              S
            </span>
          </div>

          {/* Right 3-Column Services Grid (Figma Node 1:350) */}
          <div className="lg:col-span-9 space-y-16">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
              {CORE_SERVICES.map((service, index) => {
                const isSelected = activeServiceId === service.id;
                return (
                  <motion.div
                    key={service.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: index * 0.08 }}
                    className="flex flex-col justify-between gap-7"
                  >
                    <div className="space-y-4">
                      <h3 className="font-heading font-normal capitalize text-2xl sm:text-[30px] leading-[1.4] tracking-[0.02em] text-gray-950 dark:text-white">
                        {service.title}
                      </h3>
                      <p className="font-sans text-[15px] leading-[1.85] text-gray-600 dark:text-[#cbcbcb]">
                        {service.description}
                      </p>
                    </div>

                    <div>
                      <GleamyButton
                        onClick={() => setActiveServiceId(service.id)}
                        alwaysShowAccent={isSelected}
                        className={
                          isSelected
                            ? "text-gray-950 dark:text-white"
                            : "text-gray-600 dark:text-white/80 hover:text-gray-950 dark:hover:text-white"
                        }
                      >
                        Know more
                      </GleamyButton>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Minimalist Technical Stack Breakdown for Selected Service */}
            <div className="pt-10 border-t border-black/10 dark:border-white/15">
              <div className="flex flex-wrap items-baseline justify-between gap-3 mb-7">
                <p className="font-label text-xs uppercase tracking-[0.14em] text-[#ff7e21]">
                  Core Stack — {activeService.title}
                </p>
                <span className="font-label text-[11px] uppercase tracking-[0.1em] text-gray-500 dark:text-[#7e7e7e]">
                  Select any discipline above to inspect
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="grid sm:grid-cols-2 gap-x-12 gap-y-6"
                >
                  {activeService.stack.map((skill, idx) => (
                    <div key={skill.name} className="space-y-2.5">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-heading font-normal text-gray-900 dark:text-white">
                          {skill.name}
                        </span>
                        <span className="font-label text-xs text-gray-500 dark:text-[#d0d0d0]">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="h-[2px] w-full bg-black/10 dark:bg-white/15 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${skill.level}%` }}
                          transition={{ duration: 0.65, delay: idx * 0.06, ease: "easeOut" }}
                          className="h-full bg-[#ff7e21]"
                        />
                      </div>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>

              {/* Also show remote Supabase skill categories seamlessly if connected */}
              {hasRemoteSkills && (
                <div className="mt-14 pt-10 border-t border-black/10 dark:border-white/10 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {skillCategories.map((cat) => (
                    <div key={cat.id} className="space-y-3">
                      <h4 className="font-heading text-sm uppercase tracking-[0.06em] text-[#ff7e21]">
                        {cat.title}
                      </h4>
                      <ul className="space-y-2">
                        {cat.skills.map((s) => (
                          <li
                            key={s.name}
                            className="flex items-center justify-between text-sm text-gray-700 dark:text-[#cbcbcb] border-b border-black/5 dark:border-white/5 pb-1.5"
                          >
                            <span>{s.name}</span>
                            <span className="font-label text-xs text-gray-400">{s.level}%</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
