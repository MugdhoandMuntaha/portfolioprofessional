import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  FileText,
  Search,
  ExternalLink,
  X,
  Award,
  Book,
  Copy,
  Check,
  Share2,
  Sparkles,
  Bookmark,
  Layers,
  ArrowUpRight,
  ShieldCheck,
  Tag,
  Calendar,
} from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import ScrollReveal from "./ui/ScrollReveal";
import { usePublications } from "../hooks/useSupabaseData";
import { SectionSkeleton } from "./ui/LoadingSkeleton";

const publicationTypes = [
  { id: "all", label: "All Works" },
  { id: "Journal Article", label: "Journals" },
  { id: "Conference Paper", label: "Conferences" },
  { id: "Book / Chapter", label: "Books & Monographs" },
  { id: "Preprint", label: "Preprints & Reports" },
];

const domainCategories = [
  "All Domains",
  "AI/ML",
  "Cybersecurity",
  "Full-Stack Web Dev",
];

function generateBibTeX(pub) {
  const authorKey = (pub.authors || "Author").split(",")[0].split(" ").pop().toLowerCase();
  const titleKey = pub.title.split(" ")[0].toLowerCase();
  const citeKey = `${authorKey}${pub.year || 2025}${titleKey}`;
  
  if (pub.type === "Book / Chapter") {
    return `@book{${citeKey},
  author    = {${pub.authors}},
  title     = {${pub.title}},
  publisher = {${pub.publisher || pub.venue}},
  year      = {${pub.year}},
  isbn      = {${pub.isbn || ""}}
}`;
  } else if (pub.type === "Conference Paper") {
    return `@inproceedings{${citeKey},
  author    = {${pub.authors}},
  title     = {${pub.title}},
  booktitle = {${pub.venue}},
  year      = {${pub.year}},
  doi       = {${pub.doi || ""}}
}`;
  } else {
    return `@article{${citeKey},
  author    = {${pub.authors}},
  title     = {${pub.title}},
  journal   = {${pub.venue}},
  year      = {${pub.year}},
  doi       = {${pub.doi || ""}}
}`;
  }
}

function generateAPA(pub) {
  return `${pub.authors} (${pub.year}). ${pub.title}. ${pub.venue}${pub.doi ? `. https://doi.org/${pub.doi}` : pub.isbn ? `. ISBN: ${pub.isbn}` : ""}`;
}

function PublicationModal({ pub, onClose }) {
  const [copiedFormat, setCopiedFormat] = useState(null);
  const [activeTab, setActiveTab] = useState("abstract");

  const bibtex = generateBibTeX(pub);
  const apa = generateAPA(pub);

  const handleCopy = (text, format) => {
    navigator.clipboard.writeText(text);
    setCopiedFormat(format);
    setTimeout(() => setCopiedFormat(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/80 backdrop-blur-md"
      />

      {/* Panel */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ type: "spring", duration: 0.5 }}
        className="relative w-full max-w-3xl bg-white dark:bg-gray-950 border border-gray-200 dark:border-white/10 rounded-3xl overflow-hidden shadow-2xl z-10 flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="p-6 md:p-8 border-b border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-white/2">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 text-xs font-bold rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 uppercase tracking-wider">
                  {pub.type}
                </span>
                <span className="px-3 py-1 text-xs font-bold rounded-full bg-violet-500/10 text-violet-600 dark:text-violet-400 border border-violet-500/20">
                  {pub.category}
                </span>
                {pub.isPeerReviewed && (
                  <span className="px-2.5 py-0.5 text-[11px] font-semibold rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 flex items-center gap-1">
                    <ShieldCheck size={12} /> Peer-Reviewed
                  </span>
                )}
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white font-heading leading-snug">
                {pub.title}
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-gray-400 hover:text-gray-600 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/5 transition flex-shrink-0 cursor-pointer"
              aria-label="Close details"
            >
              <X size={20} />
            </button>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-y-2 gap-x-4 text-xs text-gray-600 dark:text-gray-300 font-medium">
            <div className="flex items-center gap-1.5 text-indigo-600 dark:text-indigo-400 font-semibold">
              <Bookmark size={14} />
              {pub.authors}
            </div>
            <div className="text-gray-400">•</div>
            <div className="italic text-gray-500 dark:text-gray-400">
              {pub.venue} ({pub.year})
            </div>
          </div>
        </div>

        {/* Tab Selection */}
        <div className="flex border-b border-gray-100 dark:border-white/5 px-6 bg-gray-50/30 dark:bg-white/1">
          <button
            onClick={() => setActiveTab("abstract")}
            className={`px-4 py-3 text-xs font-bold transition-all relative border-b-2 cursor-pointer ${
              activeTab === "abstract"
                ? "border-indigo-500 text-indigo-600 dark:text-indigo-400"
                : "border-transparent text-gray-500 hover:text-gray-900 dark:hover:text-white"
            }`}
          >
            Abstract & Contributions
          </button>
          <button
            onClick={() => setActiveTab("citation")}
            className={`px-4 py-3 text-xs font-bold transition-all relative border-b-2 cursor-pointer ${
              activeTab === "citation"
                ? "border-indigo-500 text-indigo-600 dark:text-indigo-400"
                : "border-transparent text-gray-500 hover:text-gray-900 dark:hover:text-white"
            }`}
          >
            Cite Work (BibTeX / APA)
          </button>
        </div>

        {/* Scrollable Container */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
          {activeTab === "abstract" ? (
            <>
              {/* Abstract */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                  Summary & Abstract
                </h4>
                <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed bg-gray-50 dark:bg-white/2 p-5 rounded-2xl border border-gray-100 dark:border-white/5">
                  {pub.abstract}
                </p>
              </div>

              {/* Key Contributions */}
              {pub.keyContributions && (
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-500 dark:text-indigo-400 flex items-center gap-1.5">
                    <Sparkles size={14} /> Key Technical Contributions
                  </h4>
                  <div className="text-xs md:text-sm text-gray-600 dark:text-gray-300 whitespace-pre-line leading-relaxed font-sans bg-indigo-500/5 dark:bg-indigo-500/10 p-5 rounded-2xl border border-indigo-500/20">
                    {pub.keyContributions}
                  </div>
                </div>
              )}

              {/* Publication Metadata Metadata */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                {pub.doi && (
                  <div className="p-3 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/5">
                    <p className="text-[10px] uppercase font-bold text-gray-400">DOI Reference</p>
                    <p className="text-xs font-mono font-semibold text-indigo-500 truncate mt-0.5">{pub.doi}</p>
                  </div>
                )}
                {pub.isbn && (
                  <div className="p-3 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/5">
                    <p className="text-[10px] uppercase font-bold text-gray-400">ISBN Number</p>
                    <p className="text-xs font-mono font-semibold text-indigo-500 truncate mt-0.5">{pub.isbn}</p>
                  </div>
                )}
                <div className="p-3 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/5">
                  <p className="text-[10px] uppercase font-bold text-gray-400">Citations</p>
                  <p className="text-xs font-semibold text-gray-800 dark:text-white mt-0.5">{pub.citations} Citations</p>
                </div>
              </div>
            </>
          ) : (
            <div className="space-y-6">
              {/* APA Citation */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                    APA Format
                  </h4>
                  <button
                    onClick={() => handleCopy(apa, "apa")}
                    className="flex items-center gap-1.5 text-xs font-bold text-indigo-500 hover:text-indigo-600 cursor-pointer"
                  >
                    {copiedFormat === "apa" ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                    {copiedFormat === "apa" ? "Copied!" : "Copy APA"}
                  </button>
                </div>
                <div className="p-4 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-xs font-mono text-gray-800 dark:text-gray-200">
                  {apa}
                </div>
              </div>

              {/* BibTeX Citation */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                    BibTeX Reference
                  </h4>
                  <button
                    onClick={() => handleCopy(bibtex, "bibtex")}
                    className="flex items-center gap-1.5 text-xs font-bold text-indigo-500 hover:text-indigo-600 cursor-pointer"
                  >
                    {copiedFormat === "bibtex" ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                    {copiedFormat === "bibtex" ? "Copied!" : "Copy BibTeX"}
                  </button>
                </div>
                <pre className="p-4 rounded-xl bg-gray-900 text-gray-200 text-xs font-mono overflow-x-auto border border-gray-800">
                  {bibtex}
                </pre>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-white/2 flex justify-between items-center text-xs">
          <span className="text-gray-400 flex items-center gap-1.5 font-medium">
            <Calendar size={13} className="text-indigo-500" />
            Published {pub.year}
          </span>
          {pub.url && (
            <a
              href={pub.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold inline-flex items-center gap-1.5 transition shadow-sm cursor-pointer"
            >
              Read Full Publication <ArrowUpRight size={14} />
            </a>
          )}
        </div>
      </motion.div>
    </div>
  );
}

export default function Publications() {
  const { publications, loading } = usePublications();
  const [activeType, setActiveType] = useState("all");
  const [activeDomain, setActiveDomain] = useState("All Domains");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPub, setSelectedPub] = useState(null);

  if (loading) {
    return (
      <section
        id="publications"
        className="py-24 md:py-32 bg-gray-50 dark:bg-gray-900/50 relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <SectionHeading
            title="Publications & Research"
            subtitle="Peer-reviewed papers, journals, conference proceedings, and technical books"
          />
          <SectionSkeleton type="cards" />
        </div>
      </section>
    );
  }

  // Filter logic
  const filtered = publications.filter((p) => {
    const matchesType = activeType === "all" || p.type === activeType;
    const matchesDomain =
      activeDomain === "All Domains" ||
      (p.category && p.category.toLowerCase().includes(activeDomain.toLowerCase()));
    const matchesSearch =
      p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.authors.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.venue.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.abstract.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesType && matchesDomain && matchesSearch;
  });

  return (
    <section
      id="publications"
      aria-labelledby="publications-heading"
      className="py-24 md:py-32 bg-gray-50 dark:bg-gray-900/50 relative overflow-hidden"
    >
      {/* Decorative gradients */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-indigo-500/5 via-violet-500/5 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-pink-500/5 via-indigo-500/5 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeading
          id="publications-heading"
          title="Publications & Research Papers"
          subtitle="My peer-reviewed journal articles, conference papers, research monographs, and technical books in AI/ML, Cybersecurity, and Full-Stack Web Engineering"
        />

        {/* Filters and Controls */}
        <div className="space-y-4 mb-10">
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
            {/* Publication Type Tabs */}
            <ScrollReveal className="flex-1 overflow-x-auto pb-2 lg:pb-0 scrollbar-none">
              <div className="flex items-center gap-2 min-w-max">
                {publicationTypes.map((t) => {
                  const isSelected = activeType === t.id;
                  return (
                    <motion.button
                      key={t.id}
                      onClick={() => setActiveType(t.id)}
                      whileTap={{ scale: 0.95 }}
                      className={`relative px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer ${
                        isSelected
                          ? "text-white"
                          : "text-gray-600 dark:text-gray-400 bg-white dark:bg-white/5 border border-gray-200/60 dark:border-white/10 hover:border-indigo-300 dark:hover:border-indigo-500/30"
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="pubTypeFilter"
                          className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-violet-600 rounded-xl shadow-md shadow-indigo-500/20"
                          transition={{ type: "spring", stiffness: 400, damping: 30 }}
                        />
                      )}
                      <span className="relative z-10">{t.label}</span>
                    </motion.button>
                  );
                })}
              </div>
            </ScrollReveal>

            {/* Search Input */}
            <ScrollReveal direction="left" className="w-full lg:w-72">
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-400">
                  <Search size={16} />
                </span>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search papers, books, DOI..."
                  className="w-full pl-10 pr-4 py-2.5 text-xs font-medium rounded-xl bg-white dark:bg-white/5 border border-gray-200/70 dark:border-white/10 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10 text-gray-900 dark:text-white placeholder-gray-400 outline-none transition duration-200"
                />
              </div>
            </ScrollReveal>
          </div>

          {/* Sub Domain Tags */}
          <div className="flex items-center gap-2 pt-1 overflow-x-auto">
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1 mr-1">
              <Tag size={12} /> Domain:
            </span>
            {domainCategories.map((domain) => {
              const isSelected = activeDomain === domain;
              return (
                <button
                  key={domain}
                  onClick={() => setActiveDomain(domain)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/30"
                      : "text-gray-500 dark:text-gray-400 hover:bg-gray-200/60 dark:hover:bg-white/5"
                  }`}
                >
                  {domain}
                </button>
              );
            })}
          </div>
        </div>

        {/* Publications Grid */}
        {filtered.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-6">
            {filtered.map((pub, index) => (
              <ScrollReveal key={pub.id} direction="up" delay={index * 0.05}>
                <motion.div
                  onClick={() => setSelectedPub(pub)}
                  whileHover={{ y: -8, scale: 1.015 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="group relative flex flex-col justify-between h-full p-6 md:p-7 rounded-3xl bg-white dark:bg-white/5 border border-gray-200/60 dark:border-white/10 hover:border-indigo-500/60 dark:hover:border-indigo-500/60 hover:shadow-2xl hover:shadow-indigo-500/20 transition-all duration-300 cursor-pointer overflow-hidden"
                >
                  {/* Ambient background glow on hover */}
                  <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl pointer-events-none -z-10 bg-gradient-to-tr from-indigo-500/15 via-violet-500/10 to-transparent" />

                  <div className="space-y-4">
                    {/* Badges & Meta */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-1 text-[10px] font-bold rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 dark:text-indigo-400 uppercase tracking-wider group-hover:bg-indigo-500/20 transition-colors">
                          {pub.type}
                        </span>
                        <span className="px-2.5 py-1 text-[10px] font-semibold rounded-lg bg-violet-500/10 border border-violet-500/20 text-violet-600 dark:text-violet-400 group-hover:bg-violet-500/20 transition-colors">
                          {pub.category}
                        </span>
                      </div>
                      <span className="text-xs font-bold text-gray-400 font-mono">
                        {pub.year}
                      </span>
                    </div>

                    {/* Paper Title */}
                    <h3 className="text-base md:text-lg font-bold text-gray-900 dark:text-white leading-snug group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors font-heading">
                      {pub.title}
                    </h3>

                    {/* Authors & Venue */}
                    <div className="space-y-1 text-xs text-gray-500 dark:text-gray-400">
                      <p className="font-semibold text-gray-700 dark:text-gray-300">
                        {pub.authors}
                      </p>
                      <p className="italic text-indigo-500 dark:text-indigo-400/90 font-medium">
                        {pub.venue}
                      </p>
                    </div>

                    {/* Abstract snippet */}
                    <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-3 leading-relaxed">
                      {pub.abstract}
                    </p>
                  </div>

                  {/* Actions & Metrics */}
                  <div className="border-t border-gray-100 dark:border-white/5 pt-4 mt-6 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-3 text-gray-400">
                      {pub.citations > 0 && (
                        <span className="flex items-center gap-1 text-[11px] font-semibold text-gray-500 dark:text-gray-400">
                          <Award size={13} className="text-amber-500" />
                          {pub.citations} Citations
                        </span>
                      )}
                      {pub.isPeerReviewed && (
                        <span className="hidden sm:inline-flex items-center gap-1 text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold">
                          <ShieldCheck size={13} /> Peer Reviewed
                        </span>
                      )}
                    </div>

                    <span className="px-3.5 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 group-hover:bg-indigo-600 group-hover:text-white text-indigo-600 dark:text-indigo-400 text-xs font-bold flex items-center gap-1.5 transition-all">
                      View Details & Cite
                      <ArrowUpRight size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </span>
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white dark:bg-white/2 rounded-3xl border border-gray-200/60 dark:border-white/10 max-w-md mx-auto">
            <BookOpen size={36} className="mx-auto text-gray-400 mb-3" />
            <p className="font-semibold text-gray-700 dark:text-gray-300">No publications found.</p>
            <p className="text-xs text-gray-500 mt-1">Try another category tab or search query.</p>
          </div>
        )}
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedPub && (
          <PublicationModal pub={selectedPub} onClose={() => setSelectedPub(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
