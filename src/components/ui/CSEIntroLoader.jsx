import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Terminal,
  Cpu,
  Database,
  Network,
  Code2,
  Brain,
  ShieldCheck,
  Layers,
  GitBranch,
  Zap,
  ChevronRight,
  Sparkles,
  Server,
  Binary,
} from "lucide-react";

const cseCourses = [
  {
    id: "dsa",
    code: "CSE-201",
    title: "Data Structures & Algorithms",
    icon: GitBranch,
    color: "from-cyan-500 to-blue-500",
    textColor: "text-cyan-400",
    borderColor: "border-cyan-500/40",
    glowColor: "shadow-cyan-500/30",
    keywords: [
      "Trees & Graphs",
      "Dynamic Programming",
      "Hash Tables",
      "Binary Search",
      "O(N log N)",
      "Heap Sort",
      "Dijkstra's Algorithm",
      "Trie Data Structure",
      "AVLs & Red-Black Trees",
    ],
  },
  {
    id: "os",
    code: "CSE-301",
    title: "Operating Systems",
    icon: Cpu,
    color: "from-indigo-500 to-purple-500",
    textColor: "text-indigo-400",
    borderColor: "border-indigo-500/40",
    glowColor: "shadow-indigo-500/30",
    keywords: [
      "Kernel Architecture",
      "Mutex & Semaphores",
      "Virtual Memory & Paging",
      "Process Scheduling",
      "Deadlock Avoidance",
      "Multithreading",
      "System Calls",
      "Page Fault Handler",
    ],
  },
  {
    id: "dbms",
    code: "CSE-305",
    title: "Database Management Systems",
    icon: Database,
    color: "from-emerald-500 to-teal-500",
    textColor: "text-emerald-400",
    borderColor: "border-emerald-500/40",
    glowColor: "shadow-emerald-500/30",
    keywords: [
      "SQL & NoSQL",
      "ACID Transactions",
      "B-Tree Indexing",
      "Normalization (3NF/BCNF)",
      "Relational Algebra",
      "Query Optimization",
      "Database Sharding",
    ],
  },
  {
    id: "cn",
    code: "CSE-309",
    title: "Computer Networks",
    icon: Network,
    color: "from-blue-500 to-sky-400",
    textColor: "text-sky-400",
    borderColor: "border-sky-500/40",
    glowColor: "shadow-sky-500/30",
    keywords: [
      "TCP/IP & OSI Model",
      "Socket Programming",
      "DNS & BGP Routing",
      "HTTP/3 & QUIC",
      "Packet Switching",
      "Subnetting & CIDR",
      "TLS/SSL Encryption",
    ],
  },
  {
    id: "cao",
    code: "CSE-205",
    title: "Computer Architecture & Org.",
    icon: Server,
    color: "from-amber-500 to-orange-500",
    textColor: "text-amber-400",
    borderColor: "border-amber-500/40",
    glowColor: "shadow-amber-500/30",
    keywords: [
      "RISC-V & MIPS ISA",
      "Instruction Pipelining",
      "L1/L2/L3 CPU Caches",
      "ALU & Microarchitecture",
      "Register Allocation",
      "Branch Prediction",
    ],
  },
  {
    id: "oop",
    code: "CSE-103",
    title: "Object-Oriented Programming",
    icon: Code2,
    color: "from-violet-500 to-fuchsia-500",
    textColor: "text-violet-400",
    borderColor: "border-violet-500/40",
    glowColor: "shadow-violet-500/30",
    keywords: [
      "Polymorphism & Abstraction",
      "Encapsulation",
      "Inheritance Hierarchies",
      "SOLID Principles",
      "Design Patterns",
      "Generics & Reflection",
    ],
  },
  {
    id: "compiler",
    code: "CSE-401",
    title: "Compiler Design & Automata",
    icon: Binary,
    color: "from-rose-500 to-pink-500",
    textColor: "text-rose-400",
    borderColor: "border-rose-500/40",
    glowColor: "shadow-rose-500/30",
    keywords: [
      "Lexical Analysis",
      "Abstract Syntax Tree (AST)",
      "DFA & NFA Automata",
      "Context-Free Grammars",
      "LLVM Code Generation",
      "LR(1) Parsing",
    ],
  },
  {
    id: "ai",
    code: "CSE-407",
    title: "Artificial Intelligence & ML",
    icon: Brain,
    color: "from-fuchsia-500 to-cyan-400",
    textColor: "text-fuchsia-400",
    borderColor: "border-fuchsia-500/40",
    glowColor: "shadow-fuchsia-500/30",
    keywords: [
      "Neural Networks",
      "Backpropagation",
      "Transformers & LLMs",
      "Deep Learning",
      "Computer Vision",
      "Reinforcement Learning",
      "NLP Models",
    ],
  },
  {
    id: "security",
    code: "CSE-411",
    title: "Cyber Security & Cryptography",
    icon: ShieldCheck,
    color: "from-emerald-400 to-cyan-500",
    textColor: "text-emerald-300",
    borderColor: "border-emerald-400/40",
    glowColor: "shadow-emerald-400/30",
    keywords: [
      "RSA & ECC Cryptography",
      "SHA-256 Hashing",
      "Zero-Knowledge Proofs",
      "Penetration Testing",
      "Buffer Overflow Defense",
      "Public Key Infrastructure",
    ],
  },
  {
    id: "distributed",
    code: "CSE-415",
    title: "Distributed Systems & Cloud",
    icon: Layers,
    color: "from-sky-400 to-indigo-600",
    textColor: "text-sky-300",
    borderColor: "border-sky-400/40",
    glowColor: "shadow-sky-400/30",
    keywords: [
      "Raft & Paxos Consensus",
      "CAP Theorem",
      "Docker & Kubernetes",
      "gRPC Microservices",
      "Eventual Consistency",
      "Load Balancing",
    ],
  },
];

export default function CSEIntroLoader({ forceRun = false, onComplete }) {
  const [show, setShow] = useState(() => {
    if (typeof window === "undefined") return false;
    // Automatically bypass intro loader for search engine crawlers (Googlebot, Bingbot, Lighthouse)
    if (typeof navigator !== "undefined" && /bot|googlebot|crawler|spider|robot|crawling|lighthouse/i.test(navigator.userAgent)) {
      return false;
    }
    if (forceRun) return true;
    return !sessionStorage.getItem("cse-course-intro-seen");
  });

  const [courseIndex, setCourseIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState("booting"); // booting | cycling | complete
  const matrixCanvasRef = useRef(null);

  // Sync forceRun prop if triggered manually
  useEffect(() => {
    if (forceRun) {
      setShow(true);
      setCourseIndex(0);
      setProgress(0);
      setStage("booting");
    }
  }, [forceRun]);

  useEffect(() => {
    const handleReplay = () => {
      setShow(true);
      setCourseIndex(0);
      setProgress(0);
      setStage("booting");
    };
    window.addEventListener("replay-cse-intro", handleReplay);
    return () => window.removeEventListener("replay-cse-intro", handleReplay);
  }, []);

  // Matrix background effect animation
  useEffect(() => {
    if (!show) return;

    const canvas = matrixCanvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const chars = "0101010101010101λ∫Σπ√DSAOSDBMSCNCPU";
    const fontSize = 14;
    const columns = Math.floor(canvas.width / fontSize);
    const drops = Array(columns).fill(1);

    let animationFrameId;

    const drawMatrix = () => {
      ctx.fillStyle = "rgba(4, 5, 12, 0.15)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = "#06b6d4";
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }

      animationFrameId = requestAnimationFrame(drawMatrix);
    };

    drawMatrix();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, [show]);

  // Main loader progression timing loop
  useEffect(() => {
    if (!show) return;

    // Boot stage timer
    const tBoot = setTimeout(() => {
      setStage("cycling");
    }, 400);

    // Rapid Course Cycling Interval (every 220ms cycle next course)
    const interval = setInterval(() => {
      setCourseIndex((prev) => {
        const next = prev + 1;
        if (next >= cseCourses.length) {
          return 0; // loop
        }
        return next;
      });
    }, 240);

    // Smooth overall progress bar 0 -> 100% over 3.2s
    let currentProg = 0;
    const progInterval = setInterval(() => {
      currentProg += 2.5;
      if (currentProg >= 100) {
        currentProg = 100;
        clearInterval(progInterval);
      }
      setProgress(Math.floor(currentProg));
    }, 80);

    // Final finish timer after 3.4 seconds
    const tFinish = setTimeout(() => {
      setStage("complete");
      setTimeout(() => {
        setShow(false);
        sessionStorage.setItem("cse-course-intro-seen", "true");
        if (onComplete) onComplete();
      }, 500);
    }, 3400);

    return () => {
      clearTimeout(tBoot);
      clearInterval(interval);
      clearInterval(progInterval);
      clearTimeout(tFinish);
    };
  }, [show, onComplete]);

  if (!show) return null;

  const currentCourse = cseCourses[courseIndex];
  const Icon = currentCourse.icon;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, scale: 1.08 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
        className="fixed inset-0 z-[100000] bg-[#030408] text-white flex flex-col items-center justify-center overflow-hidden font-heading select-none pointer-events-auto"
      >
        {/* Background Matrix Canvas */}
        <canvas ref={matrixCanvasRef} className="absolute inset-0 opacity-25 pointer-events-none" />

        {/* Ambient Glowing Orbs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500/15 rounded-full blur-3xl animate-pulse" />
        </div>

        {/* Outer Cyber Grid Overlay */}
        <div className="relative z-20 flex flex-col items-center max-w-2xl px-6 text-center w-full">
          
          {/* Top Header Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 mb-6"
          >
            <div className="p-2 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.4)]">
              <Terminal size={20} className="animate-pulse" />
            </div>
            <div className="text-left">
              <h1 className="text-sm font-mono font-bold tracking-widest text-cyan-400 uppercase">
                CSE CORE CURRICULUM MATRIX
              </h1>
              <p className="text-[10px] font-mono text-gray-400">
                SHAH MD AL JUNAID // PORTFOLIO KERNEL
              </p>
            </div>
          </motion.div>

          {/* Active Course Card Window */}
          <motion.div
            key={currentCourse.id}
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.18 }}
            className={`relative w-full max-w-xl p-6 rounded-3xl bg-gray-950/90 border backdrop-blur-2xl shadow-2xl overflow-hidden ${currentCourse.borderColor} ${currentCourse.glowColor}`}
          >
            {/* Top Scanning Line inside card */}
            <div className={`h-1 w-full bg-gradient-to-r ${currentCourse.color} animate-pulse absolute top-0 left-0`} />

            {/* Course Code & Numbering Header */}
            <div className="flex items-center justify-between mb-4">
              <span className={`px-3 py-1 rounded-full text-xs font-mono font-bold bg-white/5 border ${currentCourse.borderColor} ${currentCourse.textColor}`}>
                {currentCourse.code}
              </span>
              <span className="text-xs font-mono text-gray-400 font-bold">
                MODULE [{courseIndex + 1} / {cseCourses.length}]
              </span>
            </div>

            {/* Course Title & Icon */}
            <div className="flex items-center justify-center gap-3 mb-5">
              <div className={`p-3 rounded-2xl bg-gradient-to-br ${currentCourse.color} text-white shadow-lg`}>
                <Icon size={28} />
              </div>
              <h2 className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${currentCourse.textColor} font-heading`}>
                {currentCourse.title}
              </h2>
            </div>

            {/* Animated Core Keywords Grid Cloud */}
            <div className="flex flex-wrap items-center justify-center gap-2 max-h-40 overflow-hidden py-1">
              {currentCourse.keywords.map((kw, idx) => (
                <motion.span
                  key={kw}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.02, duration: 0.15 }}
                  className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono font-medium text-gray-200 backdrop-blur-md shadow-sm"
                >
                  <span className="text-cyan-400 mr-1">#</span>
                  {kw}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Progress Bar & Status Footer */}
          <div className="w-full max-w-xl bg-gray-950/80 border border-white/10 rounded-2xl p-4 backdrop-blur-xl mt-6 shadow-2xl">
            <div className="flex items-center justify-between text-xs text-gray-400 mb-2 font-mono">
              <span className="flex items-center gap-1.5 text-cyan-400 font-semibold">
                <Sparkles size={14} className="animate-spin-slow" /> INITIALIZING CSE CORE ENGINE
              </span>
              <span className="text-white font-bold font-mono">{progress}%</span>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-2.5 bg-black/80 rounded-full overflow-hidden p-0.5 border border-white/10">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-indigo-500 to-fuchsia-500 shadow-[0_0_15px_rgba(6,182,212,0.8)]"
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* Live Terminal Status Ticker */}
            <div className="mt-3 flex items-center justify-between text-[11px] font-mono text-gray-400 border-t border-white/5 pt-2">
              <div className="flex items-center gap-2 truncate">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping shrink-0" />
                <span className="truncate">LOADING: {currentCourse.title.toUpperCase()}</span>
              </div>

              {/* Skip button */}
              <button
                onClick={() => {
                  setShow(false);
                  sessionStorage.setItem("cse-course-intro-seen", "true");
                  if (onComplete) onComplete();
                }}
                className="text-xs text-gray-400 hover:text-white flex items-center gap-1 cursor-pointer transition-colors shrink-0 ml-2 font-sans font-semibold"
              >
                <span>SKIP</span>
                <ChevronRight size={14} />
              </button>
            </div>
          </div>

        </div>
      </motion.div>
    </AnimatePresence>
  );
}
