import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, X, ChevronLeft, ChevronRight } from "lucide-react";
import { GithubIcon } from "./ui/Icons";
import SectionHeading from "./ui/SectionHeading";
import { useProjects, useMarketplaceApps } from "../hooks/useSupabaseData";
import { useMadMode } from "../hooks/useMadMode";
import RAGSemanticSearch from "./ui/RAGSemanticSearch";

const FILTER_OPTIONS = [
  { id: "all", label: "All Works" },
  { id: "AI & ML", label: "AI & ML" },
  { id: "Web Apps", label: "Web Apps" },
  { id: "Mobile Apps", label: "Mobile Apps" },
  { id: "Dev Tools", label: "Dev Tools" },
];

/**
 * Clean unboxed Gleamy showcase card directly mirroring Figma Frame 1:466:
 * - Sharp rectangular 4:3 image (no heavy card border or shadow box)
 * - Centered Poppins title
 * - Signature 5px #FF7E21 dot + muted Open Sans category label underneath
 */
function PortfolioCard({ project, index, onSelectProject }) {
  return (
    <motion.article
      layout
      role="button"
      tabIndex={0}
      aria-label={`View case study: ${project.title}`}
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      onClick={() => onSelectProject(project)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelectProject(project);
        }
      }}
      className="group cursor-pointer flex flex-col items-center text-center focus-visible:outline-2 focus-visible:outline-[#ff7e21] focus-visible:outline-offset-4"
    >
      {/* Sharp 4:3 Thumbnail (Figma Rectangle 73) */}
      <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#111111]">
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-[#181818] text-white/40 font-heading text-5xl">
            {project.title.charAt(0)}
          </div>
        )}

        {/* Subtle hover overlay revealing action */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/45 transition-colors duration-300 flex items-center justify-center">
          <span className="opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 inline-flex items-center gap-2 font-label text-xs uppercase tracking-[0.14em] text-white bg-black/75 px-4 py-2 border border-white/25">
            View Case Study <ArrowUpRight size={13} className="text-[#ff7e21]" />
          </span>
        </div>
      </div>

      {/* Centered Title, Category & Scannable Tech Preview (aligned across rows) */}
      <div className="mt-6 space-y-2 w-full px-1">
        <h3 className="font-heading font-normal capitalize text-[19px] sm:text-[20px] leading-[1.38] tracking-[0.015em] text-gray-950 dark:text-white group-hover:text-[#ff7e21] transition-colors line-clamp-2 min-h-[2.76em]">
          {project.title}
        </h3>
        <div className="inline-flex items-center justify-center gap-2.5">
          <span aria-hidden="true" className="w-[5px] h-[5px] rounded-full bg-[#ff7e21]" />
          <span className="font-label text-[11px] uppercase tracking-[0.12em] text-gray-500 dark:text-[#d0d0d0]">
            {project.categoryLabel || project.category}
          </span>
        </div>
        {project.techStack?.length > 0 && (
          <div className="flex flex-wrap items-center justify-center gap-1.5 pt-1">
            {project.techStack.slice(0, 2).map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 font-label text-[10px] uppercase tracking-[0.06em] border border-black/10 dark:border-white/12 text-gray-600 dark:text-[#9a9a9a]"
              >
                {tech}
              </span>
            ))}
            {project.techStack.length > 2 && (
              <span className="font-label text-[10px] text-[#ff7e21] px-1">
                +{project.techStack.length - 2}
              </span>
            )}
          </div>
        )}
      </div>
    </motion.article>
  );
}

function ProjectPreviewModal({ project, onClose, onPrev, onNext, positionLabel }) {
  if (!project) return null;

  const cleanDescription = (project.description || project.shortDescription || "")
    .replace(/^###\s+/gm, "")
    .replace(/##\s+/g, "")
    .replace(/\*\*/g, "")
    .replace(/-\s+\*\*/g, "• ")
    .replace(/#/g, "");

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md cursor-pointer"
    >
      <motion.div
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 20, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.96 }}
        transition={{ duration: 0.25 }}
        className="relative w-full max-w-3xl max-h-[88vh] bg-[#0a0a0a] text-white border border-white/15 flex flex-col overflow-hidden cursor-default"
      >
        {/* Banner Image */}
        <div className="relative h-56 sm:h-64 shrink-0 bg-[#141414] overflow-hidden">
          {project.image && (
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-black/30 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-4 right-4 p-2.5 bg-black/70 hover:bg-[#ff7e21] text-white hover:text-black transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
          <div className="absolute bottom-4 left-6 right-6 flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-[#ff7e21]" />
            <span className="font-label text-xs uppercase tracking-[0.12em] text-[#d0d0d0]">
              {project.categoryLabel || project.category}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1 space-y-6">
          <h3 className="font-heading text-2xl sm:text-3xl font-normal text-white">
            {project.title}
          </h3>

          <p className="font-sans text-sm sm:text-base text-[#cbcbcb] leading-relaxed whitespace-pre-line">
            {cleanDescription}
          </p>

          {project.techStack?.length > 0 && (
            <div className="pt-4 border-t border-white/10 space-y-3">
              <p className="font-label text-[11px] uppercase tracking-[0.14em] text-[#7e7e7e]">
                Technologies Used
              </p>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-xs font-label uppercase tracking-[0.06em] border border-white/15 text-[#d0d0d0]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 sm:px-8 py-4 border-t border-white/10 bg-black flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-label text-xs uppercase tracking-[0.1em] text-white hover:text-[#ff7e21] transition-colors cursor-pointer"
              >
                <GithubIcon size={15} /> Source Code
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-label text-xs uppercase tracking-[0.1em] px-4 py-2 bg-[#ff7e21] text-black font-medium hover:bg-white transition-colors cursor-pointer"
              >
                Launch Project <ArrowUpRight size={14} />
              </a>
            )}
          </div>
          <div className="flex items-center gap-3">
            {(onPrev || onNext) && (
              <div className="inline-flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Previous project"
                  className="p-2 border border-white/15 text-[#cbcbcb] hover:border-[#ff7e21] hover:text-[#ff7e21] transition-colors cursor-pointer"
                >
                  <ChevronLeft size={14} />
                </button>
                {positionLabel && (
                  <span className="font-label text-[10px] uppercase tracking-[0.12em] text-[#7e7e7e] px-1.5">
                    {positionLabel}
                  </span>
                )}
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Next project"
                  className="p-2 border border-white/15 text-[#cbcbcb] hover:border-[#ff7e21] hover:text-[#ff7e21] transition-colors cursor-pointer"
                >
                  <ChevronRight size={14} />
                </button>
              </div>
            )}
            <button
              type="button"
              onClick={onClose}
              className="font-label text-xs uppercase tracking-[0.1em] text-[#cbcbcb] hover:text-white transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const { projects: remoteProjects } = useProjects();
  const { apps: fallbackApps } = useMarketplaceApps();
  const { isMadMode } = useMadMode();
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);

  // Use remote Supabase projects when populated; seamlessly fall back to curated portfolio apps
  const displayProjects = useMemo(
    () =>
      remoteProjects && remoteProjects.length > 0
        ? remoteProjects.map((p) => ({
            ...p,
            categoryLabel: p.category,
          }))
        : fallbackApps.map((app) => ({
            id: app.id,
            title: app.title,
            shortDescription: app.tagline,
            description: app.description,
            category: app.category,
            categoryLabel: app.category,
            image: app.bannerUrl || app.iconUrl,
            techStack: app.tags || [],
            githubUrl: app.githubUrl,
            liveUrl: app.liveUrl,
          })),
    [remoteProjects, fallbackApps]
  );

  const matchesCategory = (project, catId) =>
    catId === "all" ||
    (project.category || "").toLowerCase() === catId.toLowerCase() ||
    (project.category || "").toLowerCase().includes(catId.split(" ")[0].toLowerCase());

  const filtered = displayProjects.filter((p) => matchesCategory(p, activeFilter));

  // Keyboard Escape + ArrowLeft/ArrowRight navigation + body scroll lock when modal is open
  useEffect(() => {
    if (!selectedProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKey = (e) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      } else if (e.key === "ArrowRight" && filtered.length > 1) {
        const idx = filtered.findIndex((p) => p.id === selectedProject.id);
        if (idx >= 0) setSelectedProject(filtered[(idx + 1) % filtered.length]);
      } else if (e.key === "ArrowLeft" && filtered.length > 1) {
        const idx = filtered.findIndex((p) => p.id === selectedProject.id);
        if (idx >= 0) setSelectedProject(filtered[(idx - 1 + filtered.length) % filtered.length]);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [selectedProject, filtered]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative py-28 md:py-36 bg-[#fafafa] dark:bg-black text-gray-950 dark:text-white overflow-hidden border-t border-black/5 dark:border-white/5"
    >
      {/* Ambient radial glow */}
      <div className="absolute inset-0 gleamy-radial-glow pointer-events-none" />

      {/* Giant faint outlined bottom banner typography matching Figma 1:464 */}
      <span
        aria-hidden="true"
        className="pointer-events-none select-none hidden sm:block absolute -bottom-10 left-0 right-0 whitespace-nowrap font-heading font-bold uppercase text-[110px] md:text-[150px] lg:text-[190px] leading-none tracking-[0.02em] gleamy-outline-text-strong"
      >
        FEATURED PORTFOLIO
      </span>

      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:pl-[180px] lg:pr-16 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            id="projects-heading"
            title="Portfolio"
            align="left"
            watermark="p"
          />

          {/* Minimalist text filter tabs with active orange underline dot */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pb-2 md:mb-16">
            {FILTER_OPTIONS.map((cat) => {
              const isActive = activeFilter === cat.id;
              const count = displayProjects.filter((p) => matchesCategory(p, cat.id)).length;
              if (cat.id !== "all" && count === 0) return null;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveFilter(cat.id)}
                  aria-pressed={isActive}
                  className={`relative min-h-[38px] font-label text-xs uppercase tracking-[0.12em] py-1.5 transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                    isActive
                      ? "text-gray-950 dark:text-white"
                      : "text-gray-500 dark:text-[#7e7e7e] hover:text-gray-950 dark:hover:text-white"
                  }`}
                >
                  <span>{cat.label}</span>
                  <span className={`text-[10px] ${isActive ? "text-[#ff7e21]" : "text-gray-400 dark:text-[#555]"}`}>
                    {count}
                  </span>
                  {isActive && (
                    <motion.span
                      layoutId="gleamyPortfolioUnderline"
                      className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#ff7e21]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {isMadMode && (
          <div className="mb-12">
            <RAGSemanticSearch />
          </div>
        )}

        {/* Unboxed Editorial 3-column Portfolio Grid matching Figma Frame 8740 */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-14"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => (
              <PortfolioCard
                key={project.id}
                project={project}
                index={index}
                onSelectProject={setSelectedProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <p className="text-center font-sans text-sm text-gray-500 dark:text-[#cbcbcb] mt-16">
            No works found in this category yet.
          </p>
        )}
      </div>

      <AnimatePresence>
        {selectedProject && (() => {
          const currentIdx = filtered.findIndex((p) => p.id === selectedProject.id);
          const hasMultiple = filtered.length > 1 && currentIdx >= 0;
          return (
            <ProjectPreviewModal
              project={selectedProject}
              onClose={() => setSelectedProject(null)}
              onPrev={hasMultiple ? () => setSelectedProject(filtered[(currentIdx - 1 + filtered.length) % filtered.length]) : undefined}
              onNext={hasMultiple ? () => setSelectedProject(filtered[(currentIdx + 1) % filtered.length]) : undefined}
              positionLabel={hasMultiple ? `${currentIdx + 1} / ${filtered.length}` : undefined}
            />
          );
        })()}
      </AnimatePresence>
    </section>
  );
}
