import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, Eye, ExternalLink, ChevronDown, X, FileText } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import GleamyButton from "./ui/GleamyButton";
import { usePersonalInfo, useExperiences } from "../hooks/useSupabaseData";
import { useMadMode } from "../hooks/useMadMode";
import ResumeAPIInspector from "./ui/ResumeAPIInspector";

const DEFAULT_TIMELINE = [
  {
    id: "exp-1",
    title: "B.Sc. in Computer Science & Engineering",
    company: "BAUST, Saidpur",
    period: "2024 — Present",
    description:
      "Focusing on Machine Learning, Artificial Intelligence, Algorithms, Cybersecurity, and Distributed Software Systems. Maintaining a 3.85/4.00 GPA while publishing applied AI/ML research.",
  },
  {
    id: "exp-2",
    title: "Full-Stack & AI Systems Engineer",
    company: "Independent & Open Source",
    period: "2021 — Present",
    description:
      "Designing and shipping full-stack web applications with React, TypeScript, Next.js, Node.js, FastAPI, PostgreSQL, and Supabase. • Built deep learning malware detection and medical imaging segmentation pipelines with PyTorch.",
  },
];

function ExperienceRow({ exp, defaultOpen = false }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const bullets = (exp.description || "")
    .split(/\s*•\s*/)
    .map((b) => b.trim())
    .filter(Boolean);

  return (
    <div className="border-b border-black/10 dark:border-white/10">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left cursor-pointer group"
      >
        <div className="space-y-1">
          <h4 className="font-heading text-xl sm:text-2xl font-normal text-gray-950 dark:text-white group-hover:text-[#ff7e21] transition-colors">
            {exp.title}
          </h4>
          <p className="font-label text-xs uppercase tracking-[0.12em] text-[#ff7e21]">
            {exp.company}
          </p>
        </div>

        <div className="flex items-center gap-5 shrink-0">
          <span className="font-label text-xs uppercase tracking-[0.12em] text-gray-500 dark:text-[#cbcbcb]">
            {exp.period}
          </span>
          <ChevronDown
            size={18}
            className={`text-[#ff7e21] transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
          />
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="pb-7 space-y-2.5 max-w-3xl">
              {bullets.map((item, idx) => (
                <p
                  key={idx}
                  className="font-sans text-sm sm:text-[15px] text-gray-600 dark:text-[#cbcbcb] leading-relaxed flex items-start gap-3"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ff7e21] mt-2 shrink-0" />
                  <span>{item}</span>
                </p>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Resume() {
  const { data: personal } = usePersonalInfo();
  const { data: experience } = useExperiences();
  const { isMadMode } = useMadMode();
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const hasResume = !!(
    personal?.resumeUrl &&
    personal.resumeUrl !== "#" &&
    personal.resumeUrl.trim() !== ""
  );
  const resumeUrl = hasResume ? personal.resumeUrl : null;
  const timelineItems = experience && experience.length > 0 ? experience : DEFAULT_TIMELINE;

  return (
    <section
      id="resume"
      aria-labelledby="resume-heading"
      className="relative py-28 md:py-36 bg-[#fafafa] dark:bg-black text-gray-950 dark:text-white border-t border-black/5 dark:border-white/5 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:pl-[180px] lg:pr-16 space-y-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeading
            id="resume-heading"
            title="Resume & Experience"
            subtitle="Curriculum Vitae, academic track record, and engineering milestones."
            align="left"
          />

          <div className="flex flex-wrap items-center gap-6 md:mb-16">
            {hasResume ? (
              <>
                <GleamyButton href={resumeUrl} target="_blank" rel="noopener noreferrer">
                  Download CV
                </GleamyButton>
                <button
                  type="button"
                  onClick={() => setIsPreviewOpen(true)}
                  className="inline-flex items-center gap-2 font-label text-xs uppercase tracking-[0.12em] text-gray-600 dark:text-[#cbcbcb] hover:text-[#ff7e21] transition-colors cursor-pointer"
                >
                  <Eye size={14} className="text-[#ff7e21]" /> Preview PDF
                </button>
              </>
            ) : (
              <span className="inline-flex items-center gap-2 font-label text-xs uppercase tracking-[0.12em] text-gray-500 dark:text-[#cbcbcb]">
                <FileText size={14} className="text-[#ff7e21]" />
                CV available upon request
              </span>
            )}
          </div>
        </div>

        {isMadMode && <ResumeAPIInspector />}

        {/* Minimalist Accordion Timeline */}
        <div className="border-t border-black/15 dark:border-white/15">
          {timelineItems.map((exp, idx) => (
            <ExperienceRow key={exp.id || idx} exp={exp} defaultOpen={idx === 0} />
          ))}
        </div>

        {hasResume && (
          <div className="flex flex-wrap items-center gap-6 pt-2">
            <a
              href={resumeUrl}
              download
              className="inline-flex items-center gap-2 font-label text-xs uppercase tracking-[0.12em] px-5 py-3 bg-[#ff7e21] text-black font-medium hover:bg-white transition-colors"
            >
              <Download size={14} /> Download Official PDF
            </a>
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-label text-xs uppercase tracking-[0.12em] text-gray-600 dark:text-[#cbcbcb] hover:text-[#ff7e21] transition-colors"
            >
              <ExternalLink size={14} /> Open in New Tab
            </a>
          </div>
        )}
      </div>

      <AnimatePresence>
        {isPreviewOpen && resumeUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsPreviewOpen(false)}
            className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              className="w-full max-w-4xl h-[88vh] bg-[#0a0a0a] border border-white/15 flex flex-col overflow-hidden"
            >
              <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
                <span className="font-heading text-sm uppercase tracking-[0.06em] text-white">
                  Curriculum Vitae — {personal?.name || "Shah Md Al Junaid"}
                </span>
                <button
                  type="button"
                  onClick={() => setIsPreviewOpen(false)}
                  className="p-2 text-white/70 hover:text-[#ff7e21] cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>
              <iframe src={resumeUrl} title="Resume Preview" className="w-full h-full border-0 bg-black" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
