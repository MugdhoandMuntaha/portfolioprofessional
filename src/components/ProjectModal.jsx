import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, ChevronLeft, ChevronRight, Target, Lightbulb, TrendingUp, User, Play } from "lucide-react";
import { GithubIcon } from "./ui/Icons";
import Button from "./ui/Button";

function ImageGallery({ images, title }) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!images || images.length === 0) return null;

  const prev = () => setActiveIndex((i) => (i - 1 + images.length) % images.length);
  const next = () => setActiveIndex((i) => (i + 1) % images.length);

  return (
    <div className="relative group">
      <div className="relative h-56 overflow-hidden rounded-t-3xl bg-gradient-to-br from-indigo-100 to-violet-100 dark:from-indigo-500/20 dark:to-violet-500/20">
        <AnimatePresence mode="wait">
          <motion.img
            key={activeIndex}
            src={images[activeIndex]}
            alt={`${title} screenshot ${activeIndex + 1}`}
            loading="lazy"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </AnimatePresence>
      </div>

      {/* Navigation arrows (only if multiple images) */}
      {images.length > 1 && (
        <>
          <button
            onClick={prev}
            className="absolute left-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/40 text-white backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/60"
            aria-label="Previous image"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            onClick={next}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/40 text-white backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/60"
            aria-label="Next image"
          >
            <ChevronRight size={16} />
          </button>
          {/* Dots */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`w-1.5 h-1.5 rounded-full transition-all ${
                  i === activeIndex ? "w-4 bg-white" : "bg-white/50 hover:bg-white/80"
                }`}
                aria-label={`View image ${i + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function CaseStudySection({ icon: Icon, title, content, color }) {
  if (!content) return null;
  return (
    <div className="flex gap-3">
      <div className={`p-2 rounded-lg flex-shrink-0 h-fit ${color}`}>
        <Icon size={14} />
      </div>
      <div>
        <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">{title}</h4>
        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{content}</p>
      </div>
    </div>
  );
}

export default function ProjectModal({ project, onClose }) {
  // Close on Escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  // Build image array: primary image + any gallery images
  const allImages = [];
  if (project.image) allImages.push(project.image);
  if (project.galleryImages && project.galleryImages.length > 0) {
    project.galleryImages.forEach((img) => {
      if (!allImages.includes(img)) allImages.push(img);
    });
  }

  const hasCaseStudy = project.problemStatement || project.approach || project.results;
  const hasEmbed = project.embedUrl;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[60] flex items-center justify-center p-4"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 30 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-white dark:bg-gray-900 rounded-3xl shadow-2xl border border-gray-200 dark:border-white/10"
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-xl bg-gray-100 dark:bg-white/10 text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors"
          aria-label="Close modal"
        >
          <X size={20} />
        </button>

        {/* Image Gallery / Header */}
        {allImages.length > 0 ? (
          <ImageGallery images={allImages} title={project.title} />
        ) : (
          <div className="h-56 bg-gradient-to-br from-indigo-100 to-violet-100 dark:from-indigo-500/20 dark:to-violet-500/20 flex items-center justify-center relative overflow-hidden rounded-t-3xl">
            <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center text-white text-4xl font-bold shadow-2xl shadow-indigo-500/30">
              {project.title.charAt(0)}
            </div>
          </div>
        )}

        {project.featured && (
          <div className="absolute top-4 left-4 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-400 to-orange-400 text-white text-xs font-bold shadow-lg z-10">
            ⭐ Featured Project
          </div>
        )}

        {/* Content */}
        <div className="p-8">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-semibold text-indigo-500 uppercase tracking-wider">
              {project.category}
            </span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 font-heading">
            {project.title}
          </h3>

          {/* Role / Contribution badge */}
          {project.role && (
            <div className="flex items-center gap-1.5 mb-4">
              <User size={14} className="text-violet-500" />
              <span className="text-sm font-medium text-violet-600 dark:text-violet-400">
                {project.role}
              </span>
            </div>
          )}

          <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
            {project.description}
          </p>

          {/* Case Study Sections (if data exists) */}
          {hasCaseStudy && (
            <div className="mb-8 space-y-4 p-5 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10">
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                Case Study
              </h4>
              <CaseStudySection
                icon={Target}
                title="Problem Statement"
                content={project.problemStatement}
                color="bg-red-50 dark:bg-red-500/10 text-red-500"
              />
              <CaseStudySection
                icon={Lightbulb}
                title="Technical Approach"
                content={project.approach}
                color="bg-amber-50 dark:bg-amber-500/10 text-amber-500"
              />
              <CaseStudySection
                icon={TrendingUp}
                title="Results & Impact"
                content={project.results}
                color="bg-emerald-50 dark:bg-emerald-500/10 text-emerald-500"
              />
            </div>
          )}

          {/* Embedded Demo (iframe) */}
          {hasEmbed && (
            <div className="mb-8">
              <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                <Play size={14} className="text-indigo-500" />
                Live Demo
              </h4>
              <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-gray-200 dark:border-white/10 shadow-lg bg-gray-50 dark:bg-white/5">
                <iframe
                  src={project.embedUrl}
                  title={`${project.title} live demo`}
                  className="absolute inset-0 w-full h-full"
                  sandbox="allow-scripts allow-same-origin allow-popups"
                  loading="lazy"
                />
              </div>
            </div>
          )}

          {/* Tech stack */}
          <div className="mb-8">
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">
              Tech Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 text-sm font-medium rounded-lg bg-gray-100 dark:bg-white/10 text-gray-700 dark:text-gray-300 border border-gray-200/50 dark:border-white/5"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-3">
            {project.githubUrl && (
              <Button
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                icon={GithubIcon}
              >
                View Code
              </Button>
            )}
            {project.liveUrl && (
              <Button
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                icon={ExternalLink}
              >
                Live Demo
              </Button>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
