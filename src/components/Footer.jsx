import { ArrowUp } from "lucide-react";
import { GithubIcon, LinkedinIcon, TwitterIcon, WhatsappIcon } from "./ui/Icons";
import { usePersonalInfo } from "../hooks/useSupabaseData";
import Logo from "./ui/Logo";

const footerLinks = [
  { label: "About", id: "about" },
  { label: "Services", id: "skills" },
  { label: "Portfolio", id: "projects" },
  { label: "Apps", id: "apps" },
  { label: "Research", id: "publications" },
  { label: "Resume", id: "resume" },
  { label: "Contact", id: "contact" },
];

export default function Footer() {
  const { data: personal } = usePersonalInfo();

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 64;
      const y = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const name = personal?.name || "Shah Md Al Junaid";
  const socialIcons = [
    { icon: GithubIcon, url: personal?.social?.github || "https://github.com/MugdhoandMuntaha", label: "GitHub" },
    { icon: LinkedinIcon, url: personal?.social?.linkedin || "https://linkedin.com", label: "LinkedIn" },
    { icon: TwitterIcon, url: personal?.social?.twitter || "https://x.com/junaidmugdho", label: "Twitter" },
    { icon: WhatsappIcon, url: "https://wa.me/8801700000000", label: "WhatsApp" },
  ];

  return (
    <footer className="mt-auto relative bg-black text-white border-t border-white/10 overflow-hidden">
      {/* Top signature thin accent line */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#ff7e21] to-transparent opacity-70" />

      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:pl-[180px] lg:pr-16 pt-16 pb-28 sm:pb-20 md:py-20">
        <div className="grid md:grid-cols-12 gap-12 items-start">
          {/* Brand */}
          <div className="md:col-span-5 space-y-4">
            <button
              type="button"
              onClick={scrollToTop}
              className="cursor-pointer"
              aria-label="Scroll to top"
            >
              <Logo className="dark:text-white text-white" />
            </button>
            <p className="text-sm text-[#cbcbcb] max-w-sm leading-relaxed">
              {personal?.tagline || "Build the Machines by Machines"} — Official portfolio of {name} (Mugdho), Computer Science &amp; Engineering at BAUST.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-4 space-y-4">
            <p className="font-label text-[11px] uppercase tracking-[0.14em] text-[#ff7e21]">
              Navigation
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-1">
              {footerLinks.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => scrollTo(link.id)}
                  className="min-h-[38px] inline-flex items-center font-label text-xs uppercase tracking-[0.1em] text-[#cbcbcb] hover:text-[#ff7e21] transition-colors cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Socials */}
          <div className="md:col-span-3 md:text-right space-y-4">
            <p className="font-label text-[11px] uppercase tracking-[0.14em] text-[#ff7e21]">
              Connect
            </p>
            <div className="flex md:justify-end gap-4">
              {socialIcons.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="p-2.5 border border-white/15 text-white/80 hover:border-[#ff7e21] hover:text-[#ff7e21] transition-colors cursor-pointer"
                  >
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-label text-[11px] uppercase tracking-[0.1em] text-[#7e7e7e]">
            © {new Date().getFullYear()} {name} (Mugdho) — All Rights Reserved
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="min-h-[44px] px-2 inline-flex items-center gap-2 font-label text-[11px] uppercase tracking-[0.12em] text-white hover:text-[#ff7e21] transition-colors cursor-pointer"
          >
            Back to top <ArrowUp size={13} className="text-[#ff7e21]" />
          </button>
        </div>
      </div>
    </footer>
  );
}
