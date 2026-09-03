import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, X, Maximize2, Minimize2, ChevronRight, CornerDownLeft, Sparkles } from "lucide-react";
import { useTheme } from "../../hooks/useTheme";
import { usePersonalInfo } from "../../hooks/useSupabaseData";
import { useMadMode } from "../../hooks/useMadMode";

const COMMAND_LIST = [
  { cmd: "help", desc: "List all available CLI commands" },
  { cmd: "whoami", desc: "Display developer identity & background" },
  { cmd: "apps", desc: "List published applications in Junaid Play Store" },
  { cmd: "apps --open <slug>", desc: "Open/launch specific application in Play Store" },
  { cmd: "skills --list", desc: "Output technical stack & core competencies" },
  { cmd: "projects", desc: "List all portfolio project case studies" },
  { cmd: "projects --open <slug>", desc: "Open/navigate to a specific project" },
  { cmd: "mad", desc: "Toggle MAD Mode (Modular Advanced Dashboard)" },
  {cmd: "architecture", desc: "View detailed system architecture & build breakdown" },
  { cmd: "sudo hire-me", desc: "Unlock priority recruiter pipeline & contact info" },
  { cmd: "theme <name>", desc: "Switch theme (bmw | sakura | indigo | emerald | cyber)" },
  { cmd: "contact", desc: "Display email, phone, location & socials" },
  { cmd: "resume", desc: "Output JSON resume schema & download link" },
  { cmd: "clear", desc: "Clear terminal buffer" },
  { cmd: "exit", desc: "Close terminal session" },
];

export default function TerminalOverlay({ isOpen, onClose }) {
  const { theme, setTheme } = useTheme();
  const { isMadMode, toggleMadMode } = useMadMode();
  const { data: personal } = usePersonalInfo();
  const [inputVal, setInputVal] = useState("");
  const [history, setHistory] = useState([
    {
      type: "system",
      content: `UNIX System Kernel v6.4.3-HYPERCORE (x86_64-linux-gnu)\nWelcome to Shah Md Al Junaid's Developer Shell.\nType 'help' to view all available commands.`,
    },
  ]);
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [isMaximized, setIsMaximized] = useState(false);

  const inputRef = useRef(null);
  const terminalEndRef = useRef(null);

  // Auto focus input on click inside terminal or when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  // Global key listener Ctrl+T or ` to toggle terminal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "t") {
        e.preventDefault();
        if (isOpen) onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Auto-scroll to bottom on content update
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const executeCommand = (cmdStr) => {
    const trimmed = cmdStr.trim();
    if (!trimmed) return;

    const newHistory = [...history, { type: "command", content: trimmed }];
    setCmdHistory((prev) => [...prev, trimmed]);
    setHistoryIndex(-1);

    const args = trimmed.split(" ");
    const baseCmd = args[0].toLowerCase();
    const subCmd = args.slice(1).join(" ").toLowerCase();

    let output = "";

    switch (baseCmd) {
      case "help":
        output = (
          <div className="space-y-2 py-1 font-mono text-xs">
            <p className="text-cyan-400 font-bold">AVAILABLE SYSTEM COMMANDS:</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-1.5 border-l-2 border-indigo-500/40 pl-3">
              {COMMAND_LIST.map((item, idx) => (
                <div key={idx} className="flex items-baseline justify-between gap-2">
                  <span className="text-emerald-400 font-bold tracking-wide">{item.cmd}</span>
                  <span className="text-gray-400 text-[11px]">{item.desc}</span>
                </div>
              ))}
            </div>
            <p className="text-gray-400 text-[11px] pt-1">
              Tip: Press <kbd className="text-amber-300">Tab</kbd> for auto-complete & <kbd className="text-amber-300">Up/Down</kbd> for command history.
            </p>
          </div>
        );
        break;

      case "whoami":
        output = (
          <div className="space-y-1.5 text-xs font-mono text-gray-200 py-1">
            <p className="text-indigo-400 font-bold">USER IDENTIFIER: {personal?.name || "Shah Md Al Junaid"}</p>
            <p className="text-gray-300"><span className="text-amber-400 font-semibold">ROLE:</span> Machine Learning Engineer & CSE Student</p>
            <p className="text-gray-300"><span className="text-amber-400 font-semibold">LOCATION:</span> Dhaka, Bangladesh 🇧🇩</p>
            <p className="text-gray-300"><span className="text-amber-400 font-semibold">STATUS:</span> <span className="text-emerald-400 font-bold animate-pulse">● AVAILABLE FOR HIRE & AI CONTRACTS</span></p>
            <p className="text-gray-400 leading-relaxed pt-1">
              {personal?.bio || "Building high-performance web applications, AI models, and scalable system infrastructure."}
            </p>
          </div>
        );
        break;

      case "architecture":
        output = (
          <div className="space-y-1 py-1 text-cyan-300 font-mono text-xs">
            <p className="font-bold text-white">Opening System Architecture Specification Modal...</p>
            <p className="text-gray-400">Stack: React 18 + Vite 6 + Three.js + Supabase + TailwindCSS</p>
          </div>
        );
        window.dispatchEvent(new CustomEvent("open-architecture-modal"));
        break;

      case "skills":
        if (subCmd === "--list" || subCmd === "" || subCmd === "list") {
          output = (
            <div className="space-y-2 text-xs font-mono py-1">
              <p className="text-purple-400 font-bold">TECHNICAL CORE MATRIX:</p>
              <div className="space-y-1 border-l-2 border-emerald-500/40 pl-3">
                <p><span className="text-emerald-400 font-bold">Languages:</span> Python, JavaScript, TypeScript, C++, SQL, HTML/CSS</p>
                <p><span className="text-cyan-400 font-bold">AI & ML:</span> PyTorch, TensorFlow, OpenCV, Scikit-Learn, RAG, LangChain</p>
                <p><span className="text-indigo-400 font-bold">Frontend:</span> React 19, Vite, Tailwind CSS, Framer Motion, Three.js (WebGL)</p>
                <p><span className="text-amber-400 font-bold">Backend & DB:</span> Node.js, Express, Supabase, PostgreSQL, REST APIs</p>
                <p><span className="text-rose-400 font-bold">DevOps & Tools:</span> Git, Docker, Linux Shell, Vite, CI/CD GitHub Actions</p>
              </div>
            </div>
          );
        } else {
          output = <span className="text-rose-400">Invalid syntax. Use 'skills --list'.</span>;
        }
        break;

      case "apps":
      case "store":
        if (subCmd.startsWith("--open")) {
          const target = subCmd.replace("--open", "").trim();
          output = (
            <div className="text-xs font-mono text-emerald-400 py-1">
              <p>🚀 Launching App from Play Store: <span className="font-bold underline">{target}</span>...</p>
              <p className="text-gray-400">Navigating to /store?app={target}</p>
            </div>
          );
          setTimeout(() => {
            window.location.href = `/store?app=${target}`;
          }, 600);
        } else if (subCmd === "--store" || subCmd === "open") {
          output = (
            <div className="text-xs font-mono text-emerald-400 py-1">
              <p>🛍️ Redirecting to Junaid Play Store...</p>
            </div>
          );
          setTimeout(() => {
            window.location.href = "/store";
          }, 500);
        } else {
          output = (
            <div className="space-y-2 text-xs font-mono py-1">
              <p className="text-cyan-400 font-bold">JUNAID PLAY STORE — PUBLISHED APPLICATIONS:</p>
              <div className="space-y-1.5 border-l-2 border-indigo-500/40 pl-3">
                <p><span className="text-emerald-400 font-bold">1. deepshield-ai</span> — Zero-Day Threat Sentinel (Web PWA • ★ 4.9)</p>
                <p><span className="text-amber-400 font-bold">2. baust-campus-connect</span> — Student Portal & Schedule (Android APK • ★ 4.8)</p>
                <p><span className="text-cyan-400 font-bold">3. neurovision-mri</span> — Brain Tumor Glioma Segmentation (Web PWA • ★ 4.9)</p>
                <p><span className="text-purple-400 font-bold">4. codepulse-cli</span> — Terminal Linter & Git Guardrails (CLI/Docker • ★ 4.9)</p>
                <p><span className="text-rose-400 font-bold">5. smartresume-ai</span> — ATS Resume Studio & Matcher (Web PWA • ★ 4.8)</p>
                <p><span className="text-indigo-400 font-bold">6. omnisync-vault</span> — Zero-Trust Encrypted P2P Vault (Web PWA • ★ 4.9)</p>
              </div>
              <p className="text-gray-400 text-[11px] pt-1">
                Commands: <kbd className="text-amber-300">apps --open &lt;slug&gt;</kbd> or <kbd className="text-amber-300">apps --store</kbd> to visit full store.
              </p>
            </div>
          );
        }
        break;

      case "projects":
        if (subCmd.startsWith("--open")) {
          const target = subCmd.replace("--open", "").trim();
          if (target) {
            output = (
              <div className="text-xs font-mono text-emerald-400 py-1">
                <p>🚀 Launching project target: <span className="font-bold underline">{target}</span>...</p>
                <p className="text-gray-400">Navigating to #projects section on page.</p>
              </div>
            );
            const el = document.getElementById("projects");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          } else {
            output = <span className="text-amber-400">Usage: projects --open &lt;slug&gt; (e.g. projects --open travelo)</span>;
          }
        } else {
          output = (
            <div className="space-y-1.5 text-xs font-mono py-1">
              <p className="text-cyan-400 font-bold">PORTFOLIO PROJECTS INDEX:</p>
              <div className="space-y-1 border-l-2 border-cyan-500/40 pl-3 text-gray-300">
                <p><span className="text-emerald-400 font-bold">1. travelo</span> — Production Travel & Flight Booking Admin Platform</p>
                <p><span className="text-emerald-400 font-bold">2. complianceos</span> — Enterprise AI Compliance Monitoring Agent System</p>
                <p><span className="text-emerald-400 font-bold">3. echo-player</span> — High-Performance React Audio & Music Player Engine</p>
                <p><span className="text-emerald-400 font-bold">4. brain-tumor-segmentation</span> — Adaptive Hybrid Multi-Swarm U-Net Model</p>
              </div>
              <p className="text-gray-400 text-[11px] pt-1">Type <span className="text-amber-300">projects --open travelo</span> to inspect card details.</p>
            </div>
          );
        }
        break;

      case "sudo":
        if (subCmd === "hire-me" || subCmd === "hireme") {
          output = (
            <div className="p-3 bg-indigo-950/80 border border-indigo-500/50 rounded-xl space-y-2 font-mono text-xs my-1 shadow-lg">
              <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
                <Sparkles size={16} className="animate-spin" />
                <span>[PERMISSION GRANTED] PRIORITY RECRUITER PIPELINE UNLOCKED</span>
              </div>
              <p className="text-gray-200">
                Thank you for testing the terminal! Let's build something exceptional together.
              </p>
              <div className="text-emerald-400 font-bold space-y-0.5 pt-1">
                <p>📧 Email: {personal?.email || "junaid.muqdho@gmail.com"}</p>
                <p>💼 LinkedIn: https://linkedin.com/in/shah-md-al-junaid</p>
                <p>🐙 GitHub: https://github.com/MugdhoandMuntaha</p>
              </div>
            </div>
          );
          const contactEl = document.getElementById("contact");
          if (contactEl) contactEl.scrollIntoView({ behavior: "smooth" });
        } else {
          output = <span className="text-rose-400">sudo: permission denied for command '{subCmd}'. Try 'sudo hire-me'.</span>;
        }
        break;

      case "hire-me":
      case "hireme":
        output = executeCommand("sudo hire-me");
        return;

      case "mad":
        toggleMadMode();
        output = (
          <div className="text-xs font-mono font-bold py-1">
            {!isMadMode ? (
              <span className="text-amber-400">
                🚀 [SYSTEM OVERDRIVE] MAD MODE ENGAGED // WebGL 3D, CI Telemetry & Vector RAG Active!
              </span>
            ) : (
              <span className="text-gray-400">
                ✓ [SYSTEM NORMALIZED] MAD MODE DISENGAGED // Standard view active.
              </span>
            )}
          </div>
        );
        break;

      case "theme":
        if (["bmw", "sakura", "indigo", "emerald", "cyber"].includes(subCmd)) {
          setTheme(subCmd);
          output = <span className="text-emerald-400 font-bold">✓ Theme environment set to '{subCmd.toUpperCase()}'.</span>;
        } else {
          output = <span className="text-amber-400">Available themes: bmw | sakura | indigo | emerald | cyber</span>;
        }
        break;

      case "contact":
        output = (
          <div className="space-y-1 text-xs font-mono text-gray-200 py-1">
            <p className="text-cyan-400 font-bold">DIRECT COMMUNICATIONS CHANNEL:</p>
            <p>📧 Email: <a href={`mailto:${personal?.email || "junaid.muqdho@gmail.com"}`} className="text-emerald-400 underline">{personal?.email || "junaid.muqdho@gmail.com"}</a></p>
            <p>🐙 GitHub: <a href={personal?.social?.github || "https://github.com/MugdhoandMuntaha"} target="_blank" rel="noreferrer" className="text-emerald-400 underline">https://github.com/MugdhoandMuntaha</a></p>
            <p>💼 LinkedIn: <a href={personal?.social?.linkedin || "https://linkedin.com"} target="_blank" rel="noreferrer" className="text-emerald-400 underline">https://linkedin.com</a></p>
          </div>
        );
        break;

      case "resume":
        output = (
          <div className="text-xs font-mono text-cyan-300 py-1 bg-black/40 p-2 rounded border border-cyan-500/30">
            <pre className="text-[11px] leading-snug">
{JSON.stringify(
  {
    name: personal?.name || "Shah Md Al Junaid",
    title: "Machine Learning Engineer",
    skills: ["PyTorch", "React 19", "Node.js", "RAG Systems", "Vite"],
    location: "Dhaka, Bangladesh",
    availability: "Immediate / Remote & On-site",
    status: "HTTP 200 OK",
  },
  null,
  2
)}
            </pre>
          </div>
        );
        break;

      case "clear":
        setHistory([]);
        setInputVal("");
        return;

      case "exit":
        onClose();
        return;

      default:
        output = (
          <span className="text-rose-400">
            command not found: '{trimmed}'. Type <span className="text-amber-300 font-bold">'help'</span> for available commands.
          </span>
        );
        break;
    }

    setHistory([...newHistory, { type: "output", content: output }]);
    setInputVal("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      executeCommand(inputVal);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const nextIdx = historyIndex < cmdHistory.length - 1 ? historyIndex + 1 : historyIndex;
      setHistoryIndex(nextIdx);
      setInputVal(cmdHistory[cmdHistory.length - 1 - nextIdx] || "");
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex > 0) {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInputVal(cmdHistory[cmdHistory.length - 1 - nextIdx] || "");
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInputVal("");
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const match = COMMAND_LIST.find((c) => c.cmd.startsWith(inputVal.trim()));
      if (match) {
        setInputVal(match.cmd);
      }
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          transition={{ type: "spring", stiffness: 350, damping: 25 }}
          className={`w-full bg-[#0a0d14] border border-gray-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col transition-all duration-300 ${
            isMaximized ? "h-[92vh] max-w-7xl" : "h-[540px] max-w-3xl"
          }`}
          onClick={() => inputRef.current?.focus()}
        >
          {/* Terminal Window Header Bar */}
          <div className="flex items-center justify-between px-4 py-3 bg-[#111622] border-b border-gray-800/80 select-none">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5">
                <button
                  onClick={onClose}
                  className="w-3 h-3 rounded-full bg-rose-500 hover:bg-rose-600 transition-colors cursor-pointer"
                  title="Close Terminal"
                />
                <button
                  onClick={() => setIsMaximized(!isMaximized)}
                  className="w-3 h-3 rounded-full bg-amber-500 hover:bg-amber-600 transition-colors cursor-pointer"
                  title="Toggle Maximize"
                />
                <div className="w-3 h-3 rounded-full bg-emerald-500" />
              </div>
              <span className="ml-3 text-xs font-mono text-gray-400 font-semibold flex items-center gap-2">
                <Terminal size={14} className="text-emerald-400" />
                junaid@devcore:~ (bash)
              </span>
            </div>

            <div className="flex items-center gap-2 text-xs font-mono text-gray-400">
              <span className="hidden sm:inline-block px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px]">
                Ctrl+T to toggle
              </span>
              <button
                onClick={() => setIsMaximized(!isMaximized)}
                className="p-1 text-gray-400 hover:text-white transition-colors cursor-pointer"
              >
                {isMaximized ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
              </button>
              <button
                onClick={onClose}
                className="p-1 text-gray-400 hover:text-rose-400 transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          {/* Terminal Body Content */}
          <div className="flex-1 p-4 overflow-y-auto font-mono text-xs text-gray-200 space-y-3 cursor-text selection:bg-indigo-500 selection:text-white">
            {history.map((item, index) => (
              <div key={index} className="space-y-1">
                {item.type === "command" && (
                  <div className="flex items-center gap-2 text-emerald-400 font-bold">
                    <span className="text-cyan-400">junaid@devcore:~$</span>
                    <span>{item.content}</span>
                  </div>
                )}
                {item.type === "system" && (
                  <div className="text-gray-400 leading-relaxed bg-white/5 p-3 rounded-xl border border-white/10">
                    <pre className="whitespace-pre-wrap font-mono">{item.content}</pre>
                  </div>
                )}
                {item.type === "output" && (
                  <div className="pl-4 text-gray-300 leading-relaxed">
                    {item.content}
                  </div>
                )}
              </div>
            ))}

            {/* Active Inline Command Prompt Input Line */}
            <div className="flex items-center gap-2 pt-1">
              <span className="text-cyan-400 font-bold shrink-0">junaid@devcore:~$</span>
              <input
                ref={inputRef}
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                onKeyDown={handleKeyDown}
                style={{ outline: "none", boxShadow: "none", border: "none", background: "transparent" }}
                className="flex-1 font-mono text-emerald-400 text-xs caret-emerald-400"
                autoFocus
                spellCheck={false}
                autoComplete="off"
              />
            </div>
            <div ref={terminalEndRef} />
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
