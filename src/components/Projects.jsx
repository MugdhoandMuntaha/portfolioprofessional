import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Sparkles, ArrowUpRight, Zap, X } from "lucide-react";
import { GithubIcon } from "./ui/Icons";
import SectionHeading from "./ui/SectionHeading";
import ScrollReveal from "./ui/ScrollReveal";
import { useProjects } from "../hooks/useSupabaseData";
import { SectionSkeleton } from "./ui/LoadingSkeleton";
import { useMadMode } from "../hooks/useMadMode";
import RAGSemanticSearch from "./ui/RAGSemanticSearch";

const projectCategories = [
  { id: "all", label: "All Projects" },
  { id: "web", label: "Web Apps" },
  { id: "mobile", label: "Mobile Apps" },
  { id: "ai", label: "AI & ML" },
  { id: "backend", label: "Backend & Systems" },
];

function ProjectCard({ project, index, onSelectProject }) {
  return (
    <ScrollReveal direction="up" delay={index * 0.05}>
      <motion.div
        whileHover={{ y: -6, scale: 1.02 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        onClick={() => onSelectProject(project)}
        className="group relative flex flex-col justify-between h-[380px] bg-white/80 dark:bg-white/5 backdrop-blur-xl rounded-3xl border border-gray-200/60 dark:border-white/10 overflow-hidden hover:border-indigo-500/50 dark:hover:border-indigo-500/50 transition-all duration-300 shadow-md hover:shadow-2xl hover:shadow-indigo-500/20 cursor-pointer"
      >
        {/* Ambient Glow */}
        <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl pointer-events-none -z-10 bg-gradient-to-tr from-indigo-500/15 via-violet-500/10 to-transparent" />

        <div>
          {/* Thumbnail Header */}
          <div className="relative h-44 overflow-hidden bg-gradient-to-br from-indigo-900/20 to-violet-900/20 border-b border-gray-100 dark:border-white/5">
            {project.image ? (
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-108"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-indigo-600/20 via-violet-600/20 to-pink-600/20">
                <div className="text-center p-4">
                  <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-500 to-pink-500 flex items-center justify-center text-white text-xl font-black shadow-lg shadow-indigo-500/30 mb-1">
                    {project.title.charAt(0)}
                  </div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-indigo-400 font-mono">
                    {project.category}
                  </p>
                </div>
              </div>
            )}

            {/* Dark Vignette Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-gray-950/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

            {/* Featured Badge */}
            {project.featured && (
              <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 text-white text-[10px] font-extrabold uppercase tracking-wider shadow-lg shadow-amber-500/30 flex items-center gap-1 border border-amber-300/30">
                <Sparkles size={10} className="animate-pulse" />
                Featured
              </div>
            )}

            {/* Category Tag */}
            <div className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-indigo-300 text-[10px] font-bold uppercase tracking-wider">
              {project.category}
            </div>
          </div>

          {/* Card Content */}
          <div className="p-5 space-y-2.5">
            <h3 className="text-base font-bold text-gray-900 dark:text-white leading-snug group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors font-heading truncate">
              {project.title}
            </h3>

            <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2 leading-relaxed">
              {project.shortDescription}
            </p>

            {/* Tech Stack Pills */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {project.techStack.slice(0, 3).map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-0.5 text-[10px] font-semibold rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 border border-indigo-500/20"
                >
                  {tech}
                </span>
              ))}
              {project.techStack.length > 3 && (
                <span className="px-2 py-0.5 text-[10px] font-bold rounded-lg bg-violet-500/10 text-violet-600 dark:text-violet-300 border border-violet-500/20">
                  +{project.techStack.length - 3}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Card Footer Actions */}
        <div className="px-5 pb-4 pt-2 border-t border-gray-100 dark:border-white/5 flex items-center justify-between gap-2 text-xs">
          <span className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
            Click for Specs & Demo <ArrowUpRight size={13} />
          </span>

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-gray-100 dark:bg-white/5 hover:bg-gray-200 dark:hover:bg-white/15 text-gray-700 dark:text-gray-300 font-bold transition-all cursor-pointer text-[11px]"
            >
              <GithubIcon size={12} />
              Code
            </a>
          )}
        </div>
      </motion.div>
    </ScrollReveal>
  );
}

{/* Rectangular Viewport Click Modal with Background Blur */}
function ProjectPreviewModal({ project, onClose }) {
  if (!project) return null;

  // Clean raw markdown heading tags & formatting for clean paragraph rendering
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
      transition={{ duration: 0.2 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-xl cursor-pointer pointer-events-auto"
    >
      <motion.div
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, scale: 0.94, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 15 }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
        className="relative w-full max-w-2xl max-h-[85vh] bg-gray-950 text-white border border-indigo-500/40 rounded-3xl shadow-2xl shadow-indigo-500/30 overflow-hidden backdrop-blur-2xl flex flex-col cursor-default"
      >
        {/* Top Image Banner */}
        <div className="relative h-48 sm:h-56 shrink-0 overflow-hidden bg-gradient-to-br from-indigo-900/40 to-violet-900/40 border-b border-white/10">
          {project.image ? (
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover object-top"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-indigo-600/30 via-violet-600/30 to-pink-600/30">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center text-white text-2xl font-bold">
                {project.title.charAt(0)}
              </div>
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/30 to-transparent" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-3.5 right-3.5 p-2 rounded-full bg-black/60 hover:bg-black text-gray-300 hover:text-white transition cursor-pointer"
            aria-label="Close modal"
          >
            <X size={18} />
          </button>

          <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
            <span className="px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 text-[10px] font-bold uppercase tracking-wider">
              {project.category}
            </span>
            {project.featured && (
              <span className="px-3 py-1 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-white text-[10px] font-extrabold uppercase tracking-wider shadow-lg flex items-center gap-1">
                <Sparkles size={11} /> Featured Project
              </span>
            )}
          </div>
        </div>

        {/* Scrollable Content Body */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1 max-h-[calc(85vh-220px)] custom-scrollbar">
          <h3 className="text-xl md:text-2xl font-bold text-white font-heading">
            {project.title}
          </h3>

          <div className="space-y-1.5 bg-white/5 p-4 rounded-2xl border border-white/10 text-xs text-gray-300 leading-relaxed font-sans">
            <p className="font-bold uppercase tracking-wider text-indigo-400 text-[10px] flex items-center gap-1 mb-1">
              <Zap size={12} /> Overview & Specifications
            </p>
            <p className="whitespace-pre-line text-xs md:text-sm leading-relaxed text-gray-300 font-sans">
              {cleanDescription}
            </p>
          </div>

          {/* Tech Stack */}
          <div className="space-y-2">
            <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
              Complete Technical Stack
            </p>
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-indigo-500/20 text-indigo-200 border border-indigo-500/30"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Action Buttons Footer */}
        <div className="p-4 border-t border-white/10 bg-gray-950/90 shrink-0 flex items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition border border-white/10 cursor-pointer"
              >
                <GithubIcon size={14} /> View Source Code
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition shadow-lg shadow-indigo-500/30 cursor-pointer"
              >
                Launch Live Demo <ArrowUpRight size={14} />
              </a>
            )}
          </div>

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-gray-300 hover:text-white text-xs font-bold transition cursor-pointer"
          >
            Close
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const { projects, loading } = useProjects();
  const { isMadMode } = useMadMode();
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);

  if (loading) {
    return (
      <section
        id="projects"
        aria-labelledby="projects-heading"
        className="py-24 md:py-32 bg-white dark:bg-gray-950 relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <SectionHeading
            id="projects-heading"
            title="Featured Projects"
            subtitle="A showcase of my recent work, open-source architectures, and full-stack applications"
          />
          <SectionSkeleton type="cards" />
        </div>
      </section>
    );
  }

  const filtered =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-24 md:py-32 bg-white dark:bg-gray-950 relative overflow-hidden"
    >
      {/* Mesh gradients */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-violet-500/5 via-indigo-500/5 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-pink-500/5 via-indigo-500/5 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          title="Featured Projects"
          subtitle="Click on any project card to launch a rectangular specs modal with full details"
        />

        {/* MAD Mode Vector RAG Search Bar */}
        {isMadMode && <RAGSemanticSearch />}

        {/* Filter bar */}
        <ScrollReveal>
          <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
            {projectCategories.map((cat) => (
              <motion.button
                key={cat.id}
                onClick={() => setActiveFilter(cat.id)}
                whileTap={{ scale: 0.95 }}
                className={`relative px-5 py-2.5 rounded-2xl text-xs md:text-sm font-bold transition-all duration-300 cursor-pointer ${
                  activeFilter === cat.id
                    ? "text-white shadow-lg shadow-indigo-500/25"
                    : "text-gray-600 dark:text-gray-400 bg-gray-50/80 dark:bg-white/5 border border-gray-200/60 dark:border-white/10 hover:border-indigo-300 dark:hover:border-indigo-500/30"
                }`}
              >
                {activeFilter === cat.id && (
                  <motion.span
                    layoutId="projectFilter"
                    className="absolute inset-0 bg-gradient-to-r from-indigo-600 via-violet-600 to-pink-600 rounded-2xl"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </motion.button>
            ))}
          </div>
        </ScrollReveal>

        {/* Projects Grid */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onSelectProject={setSelectedProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-gray-500 dark:text-gray-400 mt-12 text-sm font-medium"
          >
            No projects found in this category.
          </motion.p>
        )}
      </div>

      {/* Click-Activated Rectangular Preview Modal + Backdrop Blur */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectPreviewModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
