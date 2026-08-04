import { motion } from "framer-motion";
import { Heart, ArrowUp, Flame, Sparkles, Snowflake, Leaf, Zap } from "lucide-react";
import { GithubIcon, LinkedinIcon, TwitterIcon, WhatsappIcon } from "./ui/Icons";
import { usePersonalInfo } from "../hooks/useSupabaseData";
import { useTheme } from "../hooks/useTheme";
import Logo from "./ui/Logo";
import FireCanvas from "./ui/FireCanvas";

const footerLinks = [
  { label: "Projects", id: "projects" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Publications", id: "publications" },
  { label: "Resume", id: "resume" },
  { label: "Contact", id: "contact" },
];

export default function Footer() {
  const { data: personal, loading } = usePersonalInfo();
  const { theme } = useTheme();

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const y = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (loading) return null;

  const name = personal?.name || "Developer";
  const tagline = personal?.tagline || "";
  const socialIcons = [
    { icon: GithubIcon, url: personal?.social?.github || "#", label: "GitHub" },
    { icon: LinkedinIcon, url: personal?.social?.linkedin || "#", label: "LinkedIn" },
    { icon: TwitterIcon, url: personal?.social?.twitter || "#", label: "Twitter" },
    { icon: WhatsappIcon, url: "https://wa.me/8801700000000", label: "WhatsApp" },
  ];

  // Theme-aware styles
  let themeBorder = "from-amber-500 via-orange-500 to-red-600 shadow-[0_0_25px_#f97316]";
  let themeTextColor = "text-amber-400";
  let ThemeIcon = Flame;

  if (theme === "sakura") {
    themeBorder = "from-rose-400 via-pink-500 to-rose-600 shadow-[0_0_25px_#f43f5e]";
    themeTextColor = "text-rose-400";
    ThemeIcon = Sparkles;
  } else if (theme === "indigo") {
    themeBorder = "from-sky-400 via-indigo-500 to-blue-600 shadow-[0_0_25px_#38bdf8]";
    themeTextColor = "text-sky-400";
    ThemeIcon = Snowflake;
  } else if (theme === "emerald") {
    themeBorder = "from-emerald-400 via-teal-500 to-green-600 shadow-[0_0_25px_#10b981]";
    themeTextColor = "text-emerald-400";
    ThemeIcon = Leaf;
  } else if (theme === "cyber") {
    themeBorder = "from-cyan-400 via-fuchsia-500 to-purple-600 shadow-[0_0_25px_#06b6d4]";
    themeTextColor = "text-cyan-400";
    ThemeIcon = Zap;
  }

  return (
    <footer className="mt-auto relative bg-black text-white overflow-hidden pt-16 pb-12 border-t border-white/10">
      
      {/* 1. Dynamic Theme Canvas Background */}
      <div className="absolute inset-0 z-0 opacity-80 pointer-events-none overflow-hidden">
        <FireCanvas />
      </div>

      {/* 2. Top Theme Glow Bar */}
      <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${themeBorder}`} />

      {/* 3. Dark Overlay Tint for Readable Text */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/40 z-10 pointer-events-none" />

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="grid md:grid-cols-3 gap-8 items-start">
          
          {/* Brand & Tagline */}
          <div>
            <button
              onClick={() => scrollTo("hero")}
              className="flex items-center group w-auto mb-4 cursor-pointer"
              aria-label="Scroll to top"
            >
              <Logo className="h-10 md:h-11 w-auto" />
            </button>
            <p className="text-sm text-gray-300 max-w-xs leading-relaxed drop-shadow-md">
              {tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className={`text-xs font-bold uppercase tracking-wider ${themeTextColor} mb-4 flex items-center gap-1.5 drop-shadow-md`}>
              <ThemeIcon size={15} className="animate-pulse" />
              Quick Navigation
            </h4>
            <div className="flex flex-wrap gap-x-6 gap-y-2.5">
              {footerLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className="text-sm text-gray-200 hover:text-white transition-colors font-medium cursor-pointer drop-shadow-sm"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Social Profiles */}
          <div className="md:text-right">
            <h4 className={`text-xs font-bold uppercase tracking-wider ${themeTextColor} mb-4 drop-shadow-md`}>
              Connect With Me
            </h4>
            <div className="flex md:justify-end gap-3">
              {socialIcons.map((social) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-2.5 rounded-xl bg-black/60 backdrop-blur-md border border-white/20 text-gray-200 hover:text-white shadow-lg transition-all cursor-pointer"
                    aria-label={social.label}
                  >
                    <Icon size={18} />
                  </motion.a>
                );
              })}
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-300 flex items-center gap-1.5 drop-shadow-sm">
            © {new Date().getFullYear()} {name}. Built with{" "}
            <Heart size={14} className="text-red-500 fill-red-500 inline animate-pulse" /> and React.
          </p>

          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`flex items-center gap-2 text-xs font-bold ${themeTextColor} hover:text-white transition-colors px-4 py-2 rounded-full bg-black/70 backdrop-blur-md border border-white/20 shadow-lg cursor-pointer`}
          >
            <ThemeIcon size={14} className="animate-bounce" />
            <span>Back to top</span>
            <ArrowUp size={14} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
