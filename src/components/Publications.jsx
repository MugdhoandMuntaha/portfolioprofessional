import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Search, X, Copy, Check, ArrowUpRight, Calendar } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import { usePublications } from "../hooks/useSupabaseData";

const publicationTypes = [
  { id: "all", label: "All Works" },
  { id: "Journal Article", label: "Journals" },
  { id: "Conference Paper", label: "Conferences" },
  { id: "Book / Chapter", label: "Books" },
  { id: "Preprint", label: "Preprints" },
];

function generateBibTeX(pub) {
  const authorKey = (pub.authors || "Author").split(",")[0].split(" ").pop().toLowerCase();
  const titleKey = pub.title.split(" ")[0].toLowerCase();
  const citeKey = `${authorKey}${pub.year || 2025}${titleKey}`;
  if (pub.type === "Book / Chapter") {
    return `@book{${citeKey},\n  author    = {${pub.authors}},\n  title     = {${pub.title}},\n  publisher = {${pub.publisher || pub.venue}},\n  year      = {${pub.year}},\n  isbn      = {${pub.isbn || ""}}\n}`;
  }
  if (pub.type === "Conference Paper") {
    return `@inproceedings{${citeKey},\n  author    = {${pub.authors}},\n  title     = {${pub.title}},\n  booktitle = {${pub.venue}},\n  year      = {${pub.year}},\n  doi       = {${pub.doi || ""}}\n}`;
  }
  return `@article{${citeKey},\n  author    = {${pub.authors}},\n  title     = {${pub.title}},\n  journal   = {${pub.venue}},\n  year      = {${pub.year}},\n  doi       = {${pub.doi || ""}}\n}`;
}

function generateAPA(pub) {
  return `${pub.authors} (${pub.year}). ${pub.title}. ${pub.venue}${
    pub.doi ? `. https://doi.org/${pub.doi}` : pub.isbn ? `. ISBN: ${pub.isbn}` : ""
  }`;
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
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/85 backdrop-blur-md"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        className="relative w-full max-w-3xl bg-[#0a0a0a] text-white border border-white/15 z-10 flex flex-col max-h-[88vh] overflow-hidden"
      >
        <div className="p-6 sm:p-8 border-b border-white/10">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3 font-label text-[11px] uppercase tracking-[0.12em]">
                <span className="text-[#ff7e21]">{pub.type}</span>
                <span className="w-1 h-1 rounded-full bg-white/30" />
                <span className="text-[#cbcbcb]">{pub.category}</span>
                <span className="w-1 h-1 rounded-full bg-white/30" />
                <span className="text-[#d0d0d0]">{pub.year}</span>
              </div>
              <h3 className="font-heading text-xl sm:text-2xl font-normal leading-snug text-white">
                {pub.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#cbcbcb]">
                {pub.authors} — <span className="italic text-[#d0d0d0]">{pub.venue}</span>
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close details"
              className="p-2 text-white/70 hover:text-[#ff7e21] transition-colors cursor-pointer shrink-0"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        <div className="flex gap-8 border-b border-white/10 px-6 sm:px-8">
          <button
            type="button"
            onClick={() => setActiveTab("abstract")}
            className={`py-3.5 font-label text-xs uppercase tracking-[0.12em] border-b-2 transition-colors cursor-pointer ${
              activeTab === "abstract"
                ? "border-[#ff7e21] text-white"
                : "border-transparent text-[#7e7e7e] hover:text-white"
            }`}
          >
            Abstract
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("citation")}
            className={`py-3.5 font-label text-xs uppercase tracking-[0.12em] border-b-2 transition-colors cursor-pointer ${
              activeTab === "citation"
                ? "border-[#ff7e21] text-white"
                : "border-transparent text-[#7e7e7e] hover:text-white"
            }`}
          >
            Cite (APA / BibTeX)
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6">
          {activeTab === "abstract" ? (
            <>
              <p className="font-sans text-sm sm:text-base text-[#cbcbcb] leading-relaxed">
                {pub.abstract}
              </p>

              {pub.keyContributions && (
                <div className="pt-4 border-t border-white/10 space-y-2">
                  <p className="font-label text-[11px] uppercase tracking-[0.14em] text-[#ff7e21]">
                    Key Contributions
                  </p>
                  <p className="text-sm text-[#d0d0d0] whitespace-pre-line leading-relaxed">
                    {pub.keyContributions}
                  </p>
                </div>
              )}

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-white/10">
                {pub.doi && (
                  <div>
                    <p className="font-label text-[10px] uppercase tracking-[0.12em] text-[#7e7e7e]">DOI</p>
                    <p className="text-xs font-mono text-[#ff7e21] truncate mt-1">{pub.doi}</p>
                  </div>
                )}
                {pub.isbn && (
                  <div>
                    <p className="font-label text-[10px] uppercase tracking-[0.12em] text-[#7e7e7e]">ISBN</p>
                    <p className="text-xs font-mono text-[#ff7e21] truncate mt-1">{pub.isbn}</p>
                  </div>
                )}
                <div>
                  <p className="font-label text-[10px] uppercase tracking-[0.12em] text-[#7e7e7e]">Citations</p>
                  <p className="text-sm font-heading text-white mt-1">{pub.citations}</p>
                </div>
              </div>
            </>
          ) : (
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-label text-[11px] uppercase tracking-[0.12em] text-[#7e7e7e]">APA</span>
                  <button
                    type="button"
                    onClick={() => handleCopy(apa, "apa")}
                    className="inline-flex items-center gap-1.5 font-label text-xs uppercase tracking-[0.1em] text-[#ff7e21] cursor-pointer"
                  >
                    {copiedFormat === "apa" ? <Check size={13} /> : <Copy size={13} />}
                    {copiedFormat === "apa" ? "Copied" : "Copy"}
                  </button>
                </div>
                <div className="p-4 bg-[#141414] border border-white/10 text-xs font-mono text-[#d0d0d0]">
                  {apa}
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-label text-[11px] uppercase tracking-[0.12em] text-[#7e7e7e]">BibTeX</span>
                  <button
                    type="button"
                    onClick={() => handleCopy(bibtex, "bibtex")}
                    className="inline-flex items-center gap-1.5 font-label text-xs uppercase tracking-[0.1em] text-[#ff7e21] cursor-pointer"
                  >
                    {copiedFormat === "bibtex" ? <Check size={13} /> : <Copy size={13} />}
                    {copiedFormat === "bibtex" ? "Copied" : "Copy"}
                  </button>
                </div>
                <pre className="p-4 bg-[#141414] border border-white/10 text-xs font-mono text-[#d0d0d0] overflow-x-auto">
                  {bibtex}
                </pre>
              </div>
            </div>
          )}
        </div>

        <div className="px-6 sm:px-8 py-4 border-t border-white/10 bg-black flex items-center justify-between text-xs">
          <span className="font-label uppercase tracking-[0.1em] text-[#7e7e7e] inline-flex items-center gap-1.5">
            <Calendar size={12} className="text-[#ff7e21]" /> Published {pub.year}
          </span>
          {pub.url && (
            <a
              href={pub.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-label text-xs uppercase tracking-[0.1em] px-4 py-2 bg-[#ff7e21] text-black font-medium hover:bg-white transition-colors"
            >
              Read Paper <ArrowUpRight size={14} />
            </a>
          )}
        </div>
      </motion.div>
    </div>
  );
}

export default function Publications() {
  const { publications } = usePublications();
  const [activeType, setActiveType] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPub, setSelectedPub] = useState(null);

  const filtered = publications.filter((p) => {
    const matchesType = activeType === "all" || p.type === activeType;
    const matchesSearch =
      p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.authors.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.venue.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.abstract.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesType && matchesSearch;
  });

  return (
    <section
      id="publications"
      aria-labelledby="publications-heading"
      className="relative py-28 md:py-36 bg-[#f3f3f3] dark:bg-[#080808] text-gray-950 dark:text-white border-t border-black/5 dark:border-white/5 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:pl-[180px] lg:pr-16">
        <SectionHeading
          id="publications-heading"
          title="Research & Publications"
          subtitle="Peer-reviewed journal articles, conference papers, monographs, and technical preprints."
          align="left"
        />

        {/* Minimalist Filter & Search Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-black/10 dark:border-white/15">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {publicationTypes.map((t) => {
              const isSelected = activeType === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveType(t.id)}
                  className={`relative font-label text-xs uppercase tracking-[0.12em] pb-1.5 transition-colors cursor-pointer ${
                    isSelected
                      ? "text-gray-950 dark:text-white"
                      : "text-gray-500 dark:text-[#7e7e7e] hover:text-gray-950 dark:hover:text-white"
                  }`}
                >
                  {t.label}
                  {isSelected && (
                    <motion.span
                      layoutId="gleamyPubUnderline"
                      className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#ff7e21]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search size={15} className="absolute left-0 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search papers, DOI..."
              className="w-full pl-6 pr-2 py-2 bg-transparent border-b border-black/20 dark:border-white/25 focus:border-[#ff7e21] text-sm text-gray-950 dark:text-white placeholder-gray-400 outline-none transition-colors"
            />
          </div>
        </div>

        {/* Clean Editorial Ledger List */}
        {filtered.length > 0 ? (
          <div className="divide-y divide-black/10 dark:divide-white/10">
            {filtered.map((pub, idx) => (
              <motion.article
                key={pub.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                onClick={() => setSelectedPub(pub)}
                className="group py-8 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start cursor-pointer hover:bg-black/[0.02] dark:hover:bg-white/[0.02] transition-colors px-2 -mx-2"
              >
                {/* Year & Type */}
                <div className="lg:col-span-2 flex lg:flex-col gap-3 lg:gap-1 pt-1">
                  <span className="font-heading text-xl text-gray-950 dark:text-white">
                    {pub.year}
                  </span>
                  <span className="font-label text-[11px] uppercase tracking-[0.1em] text-[#ff7e21]">
                    {pub.type}
                  </span>
                </div>

                {/* Title & Venue */}
                <div className="lg:col-span-8 space-y-2">
                  <h3 className="font-heading font-normal text-xl sm:text-[22px] leading-[1.45] text-gray-950 dark:text-white group-hover:text-[#ff7e21] transition-colors">
                    {pub.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-[#cbcbcb]">
                    {pub.authors}
                  </p>
                  <p className="text-xs italic text-gray-500 dark:text-[#7e7e7e]">
                    {pub.venue}
                  </p>
                </div>

                {/* Citations & Arrow */}
                <div className="lg:col-span-2 flex lg:flex-col items-center lg:items-end justify-between lg:justify-start gap-2 pt-1">
                  <span className="inline-flex items-center gap-1.5 font-label text-xs uppercase tracking-[0.1em] text-gray-600 dark:text-[#d0d0d0]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ff7e21]" />
                    {pub.citations} Citations
                  </span>
                  <span className="inline-flex items-center gap-1 font-label text-[11px] uppercase tracking-[0.12em] text-gray-950 dark:text-white group-hover:text-[#ff7e21] transition-colors">
                    Details <ArrowUpRight size={14} className="text-[#ff7e21]" />
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="py-20 text-center space-y-2">
            <BookOpen size={30} className="mx-auto text-[#ff7e21]/60" />
            <p className="font-heading text-lg">No publications match your search.</p>
          </div>
        )}
      </div>

      <AnimatePresence>
        {selectedPub && (
          <PublicationModal pub={selectedPub} onClose={() => setSelectedPub(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
