/* eslint-disable no-undef, no-unused-vars */
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, FileText, Briefcase, Calendar, Eye, Sparkles, CheckCircle2, ChevronDown, X, ExternalLink, Zap } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import ScrollReveal from "./ui/ScrollReveal";
import Button from "./ui/Button";
import { usePersonalInfo, useExperiences } from "../hooks/useSupabaseData";
import { SectionSkeleton } from "./ui/LoadingSkeleton";
import { useMadMode } from "../hooks/useMadMode";
import ResumeAPIInspector from "./ui/ResumeAPIInspector";

const knownTechList = [
  "Next.js 15", "Next.js", "Tailwind CSS", "TypeScript", "FastAPI", "Docker",
  "ArcFace", "Supabase", "Capacitor", "Python", "Streamlit", "LangChain",
  "ChromaDB", "Hugging Face", "HuggingFace", "PyPDF", "python-docx", "SQL",
  "PostgreSQL", "React", "Node.js", "MLOps", "Deep Learning", "Vector Search"
];

function ExperienceItem({ exp, index, defaultOpen = false }) {
  const [isExpanded, setIsExpanded] = useState(defaultOpen);

  const rawBullets = (exp.description || "")
    .split(/\s*•\s*/)
    .map((b) => b.trim())
    .filter(Boolean);

  const matchedTech = knownTechList.filter((tech) =>
    (exp.description || "").includes(tech)
  );

  return (
    <ScrollReveal direction="up" delay={index * 0.1} className="mb-8 sm:mb-10 last:mb-0">
      <div className="relative flex gap-5 group">
        {/* Glowing Node */}
        <div className="relative z-10 flex-shrink-0 mt-3">
          <div className="w-9 h-9 rounded-2xl bg-gray-950 border-2 border-indigo-500 flex items-center justify-center shadow-lg shadow-indigo-500/25 group-hover:scale-110 transition-transform duration-300">
            <div className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-pink-500 animate-pulse" />
          </div>
        </div>

        {/* Collapsible Card Container */}
        <div className="flex-1 rounded-3xl bg-white/80 dark:bg-white/5 backdrop-blur-xl border border-gray-200/60 dark:border-white/10 hover:border-indigo-500/50 transition-all duration-300 shadow-md hover:shadow-xl overflow-hidden">
          {/* Header Row (Click to toggle!) */}
          <div
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer select-none hover:bg-white/50 dark:hover:bg-white/5 transition-colors"
          >
            <div className="space-y-1.5">
              <div className="flex items-center gap-2.5 flex-wrap">
                <h4 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white font-heading">
                  {exp.title}
                </h4>
                <span className="text-xs font-bold text-indigo-500 dark:text-indigo-400 font-mono">
                  • {exp.company}
                </span>
              </div>

              {/* Collapsed view tech preview badges */}
              {!isExpanded && (
                <div className="flex flex-wrap gap-1 pt-0.5">
                  {matchedTech.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 text-[9px] font-bold rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 border border-indigo-500/20"
                    >
                      {tech}
                    </span>
                  ))}
                  {matchedTech.length > 4 && (
                    <span className="px-1.5 py-0.5 text-[9px] font-bold rounded-lg bg-violet-500/10 text-violet-400 border border-violet-500/20">
                      +{matchedTech.length - 4}
                    </span>
                  )}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
              <span className="flex items-center gap-1 text-[11px] font-bold text-gray-600 dark:text-gray-300 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-full font-mono">
                <Calendar size={11} className="text-indigo-500" />
                {exp.period}
              </span>

              <motion.div
                animate={{ rotate: isExpanded ? 180 : 0 }}
                transition={{ duration: 0.2 }}
                className="p-1.5 rounded-xl bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-300"
              >
                <ChevronDown size={16} />
              </motion.div>
            </div>
          </div>

          {/* Expandable Content Body */}
          <AnimatePresence initial={false}>
            {isExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.28, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="px-5 sm:px-6 pb-6 pt-3 border-t border-gray-100 dark:border-white/5 space-y-4">
                  {/* Bullet points */}
                  <div className="space-y-2.5">
                    {rawBullets.map((bullet, bIdx) => (
                      <div key={bIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2 shrink-0" />
                        <span>{bullet}</span>
                      </div>
                    ))}
                  </div>

                  {/* Full Tech Stack */}
                  <div className="pt-3 border-t border-gray-100 dark:border-white/5 space-y-1.5">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-indigo-400 flex items-center gap-1">
                      <Zap size={11} /> Technologies & Key Tools
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {matchedTech.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-0.5 text-[10px] font-bold rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 border border-indigo-500/20"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </ScrollReveal>
  );
}

export default function Resume() {
  const { data: personal, loading: pLoading } = usePersonalInfo();
  const { data: experience, loading: eLoading } = useExperiences();
  const { isMadMode } = useMadMode();
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  if (pLoading || eLoading) {
    return (
      <section
        id="resume"
        className="py-24 md:py-32 bg-white dark:bg-gray-950 relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <SectionSkeleton type="default" />
        </div>
      </section>
    );
  }

  const hasResume = !!(personal?.resumeUrl && personal.resumeUrl !== "#" && personal.resumeUrl.trim() !== "");
  const resumeUrl = hasResume ? personal.resumeUrl : null;

  const handleDownload = async (e) => {
    if (!hasResume || !resumeUrl) {
      e.preventDefault();
      return;
    }

    if (resumeUrl.startsWith("http") && !resumeUrl.includes(window.location.origin)) {
      e.preventDefault();
      try {
        const response = await fetch(resumeUrl);
        if (!response.ok) throw new Error("Failed to fetch file");
        const blob = await response.blob();
        const blobUrl = window.URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = blobUrl;
        const fileName = resumeUrl.split("/").pop().split("?")[0] || "Shah_Md_Al_Junaid_Resume.pdf";
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(blobUrl);
      } catch (err) {
        console.error("Blob download failed, opening in new tab instead:", err);
        window.open(resumeUrl, "_blank", "noopener,noreferrer");
      }
    }
  };

  return (
    <section
      id="resume"
      aria-labelledby="resume-heading"
      className="py-24 md:py-32 bg-white dark:bg-gray-950 relative overflow-hidden"
    >
      {/* Mesh glow backdrops */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-gradient-to-r from-indigo-500/5 via-violet-500/5 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-l from-pink-500/5 via-violet-500/5 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        <SectionHeading
          id="resume-heading"
          title="Resume & Experience"
          subtitle="A comprehensive overview of my professional experience, architecture milestones, and technical credentials"
        />

        {/* MAD Mode Resume API Inspector */}
        {isMadMode && <ResumeAPIInspector />}

        {/* 1 Column Vertical Stack */}
        <div className="space-y-10">
          
          {/* ==================== ROW 1: EXECUTIVE CV HUB ==================== */}
          <ScrollReveal direction="up">
            <div className="p-7 sm:p-8 rounded-3xl bg-white/80 dark:bg-white/5 backdrop-blur-xl border border-gray-200/60 dark:border-white/10 shadow-xl space-y-6">
              
              {/* Header */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="px-3.5 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 text-xs font-extrabold uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles size={12} className="animate-pulse" /> Verified Curriculum Vitae
                </span>

                <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                  <CheckCircle2 size={11} /> ATS 100% Safe
                </span>
              </div>

              {/* Showcase Banner */}
              <div className="relative p-6 sm:p-7 rounded-2xl bg-gradient-to-br from-indigo-950/90 via-gray-950 to-violet-950/90 border border-indigo-500/30 text-white space-y-4 shadow-2xl overflow-hidden group">
                <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/20 rounded-full blur-2xl pointer-events-none group-hover:scale-150 transition-transform duration-700" />

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-500 to-pink-500 flex items-center justify-center text-white shadow-lg shadow-indigo-500/30 shrink-0">
                      <FileText size={28} />
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold font-heading text-white">
                        Shah Md Al Junaid
                      </h3>
                      <p className="text-xs sm:text-sm text-indigo-300 font-mono">
                        Machine Learning Engineer & Full-Stack Architect
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-xl bg-white/10 text-gray-200 border border-white/10 text-xs font-mono">
                      PDF Document
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 text-center text-xs font-mono pt-3 border-t border-white/10 relative z-10">
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                    <span className="text-[9px] uppercase font-sans text-gray-400 block font-bold">File Format</span>
                    PDF (1-Page)
                  </div>
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                    <span className="text-[9px] uppercase font-sans text-gray-400 block font-bold">Status</span>
                    Updated 2026
                  </div>
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                    <span className="text-[9px] uppercase font-sans text-gray-400 block font-bold">Parsing</span>
                    ATS Safe
                  </div>
                </div>
              </div>

              {/* Action Buttons Row */}
              <div className="flex flex-col sm:flex-row items-center gap-3">
                <Button
                  href={hasResume ? resumeUrl : undefined}
                  disabled={!hasResume}
                  onClick={handleDownload}
                  download
                  variant="primary"
                  icon={Download}
                  className="w-full sm:flex-1 text-xs py-3 shadow-lg shadow-indigo-500/20"
                >
                  {hasResume ? "Download Official PDF Resume" : "Resume Not Uploaded"}
                </Button>

                {hasResume && (
                  <div className="grid grid-cols-2 gap-3 w-full sm:w-auto">
                    <button
                      onClick={() => setIsPreviewOpen(true)}
                      className="px-4 py-3 rounded-2xl bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-600 dark:text-indigo-300 border border-indigo-500/30 transition-all cursor-pointer text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm"
                    >
                      <Eye size={14} /> Fullscreen Modal
                    </button>

                    <a
                      href={resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-3 rounded-2xl bg-gray-100 dark:bg-white/10 hover:bg-gray-200 dark:hover:bg-white/20 text-gray-800 dark:text-gray-200 border border-gray-200/60 dark:border-white/15 transition-all cursor-pointer text-xs font-bold flex items-center justify-center gap-1.5"
                    >
                      <ExternalLink size={14} /> Open in New Tab
                    </a>
                  </div>
                )}
              </div>

            </div>
          </ScrollReveal>

          {/* ==================== ROW 2: COLLAPSIBLE CAREER TIMELINE ==================== */}
          <ScrollReveal direction="up" delay={0.1}>
            <div className="p-7 sm:p-8 rounded-3xl bg-white/80 dark:bg-white/5 backdrop-blur-xl border border-gray-200/60 dark:border-white/10 shadow-xl space-y-6">
              
              <div className="flex items-center justify-between border-b border-gray-100 dark:border-white/5 pb-4">
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2.5 font-heading">
                  <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-500 border border-indigo-500/20">
                    <Briefcase size={20} />
                  </div>
                  Professional Timeline
                </h3>
                <span className="text-xs font-mono font-bold text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
                  {experience?.length || 0} Roles Logged (Click to Expand)
                </span>
              </div>

              <div className="relative pl-1 pt-2">
                {/* Glowing vertical gradient line */}
                <div className="absolute left-[17px] top-4 bottom-4 w-[2.5px] bg-gradient-to-b from-indigo-500 via-violet-500 to-pink-500 rounded-full" />

                {!experience || experience.length === 0 ? (
                  <p className="text-gray-500 dark:text-gray-400 text-center py-10 text-xs">
                    No experience details added yet.
                  </p>
                ) : (
                  experience.map((exp, index) => (
                    <ExperienceItem
                      key={exp.id || index}
                      exp={exp}
                      index={index}
                      defaultOpen={index === 0}
                    />
                  ))
                )}
              </div>

            </div>
          </ScrollReveal>

        </div>
      </div>

      {/* Fullscreen PDF Modal */}
      <AnimatePresence>
        {isPreviewOpen && resumeUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl"
            onClick={() => setIsPreviewOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl h-[90vh] bg-gray-950 border border-indigo-500/40 rounded-3xl overflow-hidden shadow-2xl flex flex-col"
            >
              {/* Modal Bar */}
              <div className="px-6 py-4 bg-gray-900 border-b border-gray-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FileText size={18} className="text-indigo-400" />
                  <span className="text-sm font-bold text-white font-heading">
                    Full Document View — Shah Md Al Junaid Resume
                  </span>
                </div>

                <button
                  onClick={() => setIsPreviewOpen(false)}
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-gray-300 hover:text-white transition cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Iframe Full PDF */}
              <iframe
                src={resumeUrl}
                title="Resume Fullscreen View"
                className="w-full h-full border-0 bg-gray-900"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
