import { useState, useEffect, useRef, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Command,
  CornerDownLeft,
  Hash,
  Folder,
  User,
  BookOpen,
  Briefcase,
  Mail,
  Sparkles,
  Play,
  ShoppingBag,
} from "lucide-react";
import { useProjects, usePublications, usePersonalInfo, useMarketplaceApps } from "../hooks/useSupabaseData";
import { useMadMode } from "../hooks/useMadMode";

const sectionCommands = [
  { id: "mad-toggle", label: "Toggle MAD Mode (Modular Advanced Dashboard)", icon: Sparkles, section: "mad", type: "system" },
  { id: "store-page", label: "Open Play Store / App Marketplace", icon: Play, section: "store", type: "system" },
  { id: "hero", label: "Home", icon: Hash, section: "hero", type: "section" },
  { id: "apps", label: "Apps Marketplace Section", icon: ShoppingBag, section: "apps", type: "section" },
  { id: "projects", label: "Projects Showcase", icon: Folder, section: "projects", type: "section" },
  { id: "about", label: "About Shah Md Al Junaid", icon: User, section: "about", type: "section" },
  { id: "skills", label: "Skills & Technical Stack", icon: Hash, section: "skills", type: "section" },
  { id: "resume", label: "Experience & Resume", icon: Briefcase, section: "resume", type: "section" },
  { id: "publications", label: "Publications & Research Papers", icon: BookOpen, section: "publications", type: "section" },
  { id: "contact", label: "Get In Touch", icon: Mail, section: "contact", type: "section" },
];

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) {
    const offset = 80;
    const y = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: y, behavior: "smooth" });
  }
}

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  const { projects } = useProjects();
  const { publications } = usePublications();
  const { data: personal } = usePersonalInfo();
  const { apps } = useMarketplaceApps();
  const navigate = useNavigate();

  // Check if query matches Junaid / Mugdho / Author search terms
  const isPersonSearch = useMemo(() => {
    if (!query.trim()) return false;
    const q = query.toLowerCase().trim();
    const terms = ["junaid", "mugdho", "shah", "who", "about", "bio", "author", "creator", "developer", "owner", "profile"];
    return terms.some((t) => q.includes(t));
  }, [query]);

  // Build dynamic commands from data
  const allCommands = useMemo(() => {
    const appCommands = (apps || []).map((app) => ({
      id: `app-${app.id}`,
      label: `${app.title} (${app.platform})`,
      description: `${app.category} • ★ ${app.rating} • ${app.downloads}`,
      icon: Play,
      type: "application",
      action: () => navigate(`/store?app=${app.slug}`),
    }));

    const projectCommands = (projects || []).map((p) => ({
      id: `project-${p.id}`,
      label: p.title,
      description: p.shortDescription,
      icon: Folder,
      type: "project",
      action: () => scrollToSection("projects"),
      url: p.liveUrl || p.githubUrl,
    }));

    const publicationCommands = (publications || []).map((pub) => ({
      id: `publication-${pub.id}`,
      label: pub.title,
      description: `${pub.type} • ${pub.venue}`,
      icon: BookOpen,
      type: "publication",
      action: () => scrollToSection("publications"),
      url: pub.url,
    }));

    return [...sectionCommands, ...appCommands, ...projectCommands, ...publicationCommands];
  }, [apps, projects, publications, navigate]);

  // Filter commands based on query
  const filtered = useMemo(() => {
    if (!query.trim()) return allCommands;
    const q = query.toLowerCase();
    return allCommands.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(q) ||
        (cmd.description && cmd.description.toLowerCase().includes(q)) ||
        cmd.type.toLowerCase().includes(q)
    );
  }, [query, allCommands]);

  // Reset selected index when results change
  useEffect(() => {
    setSelectedIndex(0);
  }, [filtered.length, query]);

  // Keyboard shortcut to open
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  // Scroll selected item into view
  useEffect(() => {
    if (listRef.current) {
      const selectedEl = listRef.current.children[selectedIndex];
      if (selectedEl) {
        selectedEl.scrollIntoView({ block: "nearest" });
      }
    }
  }, [selectedIndex]);

  const { toggleMadMode } = useMadMode();

  const executeCommand = (cmd) => {
    setIsOpen(false);
    if (cmd.id === "mad-toggle") {
      toggleMadMode();
      return;
    }
    if (cmd.id === "store-page") {
      navigate("/store");
      return;
    }
    if (cmd.action) {
      cmd.action();
    } else if (cmd.section) {
      if (window.location.pathname !== "/") {
        navigate("/#" + cmd.section);
      } else {
        scrollToSection(cmd.section);
      }
    }
    if (cmd.url) {
      setTimeout(() => window.open(cmd.url, "_blank"), 300);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => Math.min(prev + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => Math.max(prev - 1, 0));
    } else if (e.key === "Enter" && filtered[selectedIndex]) {
      e.preventDefault();
      executeCommand(filtered[selectedIndex]);
    }
  };

  const groupedResults = useMemo(() => {
    const groups = {};
    filtered.forEach((cmd) => {
      const group = cmd.type === "section" ? "Navigation" : cmd.type === "project" ? "Projects" : "Publications";
      if (!groups[group]) groups[group] = [];
      groups[group].push(cmd);
    });
    return groups;
  }, [filtered]);

  let flatIndex = 0;

  const displayName = personal?.full_name || "Shah Md Al Junaid (Mugdho)";
  const displayRole = personal?.role_title || "Full Stack Developer & AI Engineer";
  const displayBio = personal?.bio || "Building high-performance web applications, AI systems, and modern digital experiences.";
  const avatarUrl = personal?.avatar_url || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80";

  return (
    <>
      {/* Trigger hint pill */}
      <motion.button
        onClick={() => setIsOpen(true)}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.5 }}
        className="fixed bottom-6 left-6 z-30 hidden md:flex items-center gap-2 px-3.5 py-2.5 rounded-2xl bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-white/10 text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-500/30 transition-all duration-300 shadow-xl text-xs font-medium cursor-pointer group"
        aria-label="Open command palette"
      >
        <Search size={14} className="group-hover:text-indigo-500 transition-colors" />
        <span className="font-semibold">Search</span>
        <kbd className="ml-1 px-1.5 py-0.5 rounded-md bg-gray-100 dark:bg-white/10 text-[10px] font-mono font-bold border border-gray-200/50 dark:border-white/5 text-gray-600 dark:text-gray-300">
          ⌘K
        </kbd>
      </motion.button>

      {/* Modal Overlay */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[70] flex items-start justify-center pt-[12vh] px-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setIsOpen(false)}
            />

            {/* Palette */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
              className="relative w-full max-w-xl bg-white dark:bg-gray-950 border border-gray-200/60 dark:border-white/10 rounded-3xl shadow-2xl overflow-hidden"
            >
              {/* Search Input */}
              <div className="flex items-center gap-3 px-5 py-4 border-b border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-white/2">
                <Search size={18} className="text-indigo-500 flex-shrink-0" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Search 'Junaid', 'Mugdho', projects, skills..."
                  className="flex-1 bg-transparent text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 outline-none text-sm font-medium"
                />
                <kbd className="px-2 py-1 rounded-lg bg-gray-200/70 dark:bg-white/10 text-[10px] font-mono font-bold text-gray-500 dark:text-gray-400">
                  ESC
                </kbd>
              </div>

              {/* Special Featured Person Card when searching Junaid / Mugdho */}
              {isPersonSearch && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="m-3 p-4 rounded-2xl bg-gradient-to-r from-indigo-500/10 via-violet-500/10 to-pink-500/10 border border-indigo-500/20 dark:border-white/10"
                >
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <img
                        src={avatarUrl}
                        alt={displayName}
                        className="w-14 h-14 rounded-2xl object-cover border-2 border-indigo-500/30 shadow-md"
                      />
                      <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white dark:border-gray-950" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h4 className="text-base font-bold text-gray-900 dark:text-white truncate font-heading">
                          {displayName}
                        </h4>
                        <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-indigo-500 text-white uppercase tracking-wider">
                          Author
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 truncate">
                        {displayRole}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-1 mt-0.5">
                        {displayBio}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mt-3 pt-3 border-t border-indigo-500/10 dark:border-white/5">
                    <button
                      onClick={() => {
                        setIsOpen(false);
                        scrollToSection("about");
                      }}
                      className="flex-1 py-1.5 px-3 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 transition cursor-pointer text-center"
                    >
                      View Profile
                    </button>
                    <button
                      onClick={() => {
                        setIsOpen(false);
                        scrollToSection("contact");
                      }}
                      className="flex-1 py-1.5 px-3 rounded-xl bg-white dark:bg-white/10 text-gray-800 dark:text-white border border-gray-200 dark:border-white/10 text-xs font-semibold hover:bg-gray-50 dark:hover:bg-white/20 transition cursor-pointer text-center"
                    >
                      Get in Touch
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Results List */}
              <div ref={listRef} className="max-h-[45vh] overflow-y-auto p-2">
                {filtered.length === 0 && !isPersonSearch ? (
                  <div className="py-12 text-center text-sm text-gray-400 dark:text-gray-500">
                    No results found for "<span className="text-gray-600 dark:text-gray-300 font-medium">{query}</span>"
                  </div>
                ) : (
                  Object.entries(groupedResults).map(([group, commands]) => (
                    <div key={group} className="mb-2">
                      <p className="px-3 py-1.5 text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                        {group}
                      </p>
                      {commands.map((cmd) => {
                        const currentIndex = flatIndex++;
                        const isSelected = currentIndex === selectedIndex;
                        const Icon = cmd.icon;

                        return (
                          <button
                            key={cmd.id}
                            onClick={() => executeCommand(cmd)}
                            onMouseEnter={() => setSelectedIndex(currentIndex)}
                            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all duration-150 cursor-pointer ${
                              isSelected
                                ? "bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400"
                                : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5"
                            }`}
                          >
                            <div className={`p-1.5 rounded-lg flex-shrink-0 ${
                              isSelected
                                ? "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-500"
                                : "bg-gray-100 dark:bg-white/5 text-gray-400 dark:text-gray-500"
                            }`}>
                              <Icon size={14} />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className={`text-sm font-medium truncate ${
                                isSelected ? "text-indigo-600 dark:text-indigo-400" : "text-gray-900 dark:text-white"
                              }`}>
                                {cmd.label}
                              </p>
                              {cmd.description && (
                                <p className="text-xs text-gray-400 dark:text-gray-500 truncate">
                                  {cmd.description}
                                </p>
                              )}
                            </div>
                            {isSelected && (
                              <div className="flex items-center gap-1 flex-shrink-0">
                                <CornerDownLeft size={12} className="text-indigo-400" />
                              </div>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  ))
                )}
              </div>

              {/* Footer hints */}
              <div className="px-4 py-2.5 border-t border-gray-100 dark:border-white/5 flex items-center justify-between text-[10px] text-gray-400 dark:text-gray-500 font-medium bg-gray-50/50 dark:bg-white/2">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1">
                    <kbd className="px-1 py-0.5 rounded bg-gray-200/60 dark:bg-white/5 font-mono border border-gray-200/50 dark:border-white/10">↑↓</kbd>
                    Navigate
                  </span>
                  <span className="flex items-center gap-1">
                    <kbd className="px-1 py-0.5 rounded bg-gray-200/60 dark:bg-white/5 font-mono border border-gray-200/50 dark:border-white/10">↵</kbd>
                    Select
                  </span>
                </div>
                <span className="flex items-center gap-1 font-semibold text-indigo-500">
                  <Sparkles size={10} />
                  Junaid Portfolio Command Search
                </span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
