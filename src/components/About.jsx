import { motion } from "framer-motion";
import { MapPin, GraduationCap, ArrowUpRight } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import GleamyButton from "./ui/GleamyButton";
import { usePersonalInfo } from "../hooks/useSupabaseData";
import { useMadMode } from "../hooks/useMadMode";
import RealtimeVisitorMap from "./ui/RealtimeVisitorMap";
import BigOPlayground from "./ui/BigOPlayground";

export default function About() {
  const { data: personal } = usePersonalInfo();
  const { isMadMode } = useMadMode();

  if (!personal) return null;

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 64;
      const y = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative py-28 md:py-36 bg-[#fafafa] dark:bg-black text-gray-950 dark:text-white overflow-hidden border-t border-black/5 dark:border-white/5"
    >
      {/* Subtle ambient glow matching Figma Ellipse 2 */}
      <div className="absolute inset-0 gleamy-radial-glow pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:pl-[180px] lg:pr-16 relative z-10">
        <SectionHeading id="about-heading" title="About Us" align="left" />

        {/* Figma Frame 1:157 split layout: Giant watermark left, uppercase statement right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left column: Giant Outlined Watermark + Prominent Editorial Portrait + Location meta */}
          <div className="lg:col-span-4 relative flex flex-col items-start gap-8">
            <figure className="hidden lg:block relative w-[220px] mb-2">
              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute -top-16 -left-12 font-heading lowercase font-normal text-[280px] leading-[0.8] gleamy-outline-text -z-10"
              >
                j
              </span>
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 translate-x-3 translate-y-3 border border-[#ff7e21]"
                />
                <img
                  src="/images/shah-md-al-junaid-mugdho-baust.jpg"
                  alt="Shah Md Al Junaid (Mugdho) — Junaid BAUST, Mugdho BAUST, CSE Student & AI Engineer"
                  width="220"
                  height="220"
                  loading="eager"
                  className="relative w-[220px] h-[220px] object-cover border border-white/15 bg-[#111111]"
                />
              </div>
              <figcaption className="mt-5 font-label text-[10px] uppercase tracking-[0.12em] text-gray-500 dark:text-[#7e7e7e]">
                Shah Md Al Junaid (Mugdho) — BAUST CSE
              </figcaption>
            </figure>

            <figure className="lg:hidden flex items-center gap-4">
              <img
                src="/images/shah-md-al-junaid-mugdho-baust.jpg"
                alt="Shah Md Al Junaid (Mugdho) — Junaid BAUST, Mugdho BAUST, CSE Student & AI Engineer"
                width="96"
                height="96"
                className="w-24 h-24 object-cover border border-[#ff7e21]/70 shrink-0"
              />
              <figcaption>
                <p className="font-heading text-lg uppercase tracking-[0.04em]">
                  {personal.name} (Mugdho)
                </p>
                <p className="font-label text-xs uppercase tracking-[0.08em] text-[#ff7e21]">
                  BAUST • CSE
                </p>
              </figcaption>
            </figure>

            <div className="space-y-4 border-t border-black/10 dark:border-white/15 pt-6 w-full max-w-xs">
              <div className="flex items-start gap-3 text-sm">
                <GraduationCap size={16} className="text-[#ff7e21] mt-1 shrink-0" />
                <div>
                  <p className="font-heading text-xs uppercase tracking-[0.08em] text-gray-500 dark:text-[#7e7e7e]">
                    Education
                  </p>
                  <p className="font-sans text-gray-900 dark:text-white mt-0.5">
                    {personal.education.degree} • {personal.education.gpa}
                  </p>
                  <p className="font-sans text-xs text-gray-500 dark:text-[#cbcbcb]">
                    {personal.education.university}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 text-sm">
                <MapPin size={16} className="text-[#ff7e21] mt-1 shrink-0" />
                <div>
                  <p className="font-heading text-xs uppercase tracking-[0.08em] text-gray-500 dark:text-[#7e7e7e]">
                    Based In
                  </p>
                  <p className="font-sans text-gray-900 dark:text-white mt-0.5">
                    {personal.location} (GMT+6)
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right column: Editorial Statement mirroring Figma Node 1:247 & 1:250 */}
          <div className="lg:col-span-8 space-y-8">
            <motion.h3
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="font-heading font-normal uppercase text-2xl sm:text-3xl md:text-[38px] leading-[1.45] tracking-[0.02em] text-gray-950 dark:text-white"
            >
              We Are A Digital Engineering Mind.
            </motion.h3>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="font-heading font-normal uppercase text-lg sm:text-2xl md:text-[28px] leading-[1.75] tracking-[0.02em] text-gray-700 dark:text-[#f2f2f2]"
            >
              {personal.bio}
            </motion.p>

            {/* Signature Gleamy Contact CTA */}
            <div className="pt-2 flex flex-wrap items-center gap-8 sm:gap-12">
              <GleamyButton onClick={() => scrollTo("contact")} size="lg">
                Contact us
              </GleamyButton>

              <button
                type="button"
                onClick={() => scrollTo("resume")}
                className="inline-flex items-center gap-2 font-label text-xs uppercase tracking-[0.12em] text-gray-600 dark:text-[#cbcbcb] hover:text-[#ff7e21] transition-colors cursor-pointer"
              >
                View Resume &amp; Timeline <ArrowUpRight size={14} className="text-[#ff7e21]" />
              </button>
            </div>

            {/* Minimalist Horizontal Metrics Strip */}
            <div className="pt-10 border-t border-black/10 dark:border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-8">
              <div>
                <p className="font-heading text-3xl sm:text-4xl font-normal text-gray-950 dark:text-white">
                  5<span className="text-[#ff7e21]">+</span>
                </p>
                <p className="font-label text-[11px] uppercase tracking-[0.12em] text-gray-500 dark:text-[#7e7e7e] mt-1">
                  Years Building
                </p>
              </div>
              <div>
                <p className="font-heading text-3xl sm:text-4xl font-normal text-gray-950 dark:text-white">
                  3.85
                </p>
                <p className="font-label text-[11px] uppercase tracking-[0.12em] text-gray-500 dark:text-[#7e7e7e] mt-1">
                  Current GPA
                </p>
              </div>
              <div>
                <p className="font-heading text-3xl sm:text-4xl font-normal text-gray-950 dark:text-white">
                  15<span className="text-[#ff7e21]">+</span>
                </p>
                <p className="font-label text-[11px] uppercase tracking-[0.12em] text-gray-500 dark:text-[#7e7e7e] mt-1">
                  AI/ML Models
                </p>
              </div>
              <div>
                <p className="font-heading text-3xl sm:text-4xl font-normal text-gray-950 dark:text-white">
                  6<span className="text-[#ff7e21]">+</span>
                </p>
                <p className="font-label text-[11px] uppercase tracking-[0.12em] text-gray-500 dark:text-[#7e7e7e] mt-1">
                  Research Papers
                </p>
              </div>
            </div>

            {/* Interests row with signature orange dot separators */}
            {personal.interests?.length > 0 && (
              <div className="pt-4 flex flex-wrap items-center gap-x-4 gap-y-2 font-label text-xs uppercase tracking-[0.1em] text-gray-600 dark:text-[#cbcbcb]">
                {personal.interests.map((interest, idx) => (
                  <span key={interest} className="inline-flex items-center gap-4">
                    <span>{interest}</span>
                    {idx < personal.interests.length - 1 && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#ff7e21]" aria-hidden="true" />
                    )}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* MAD Mode Telemetry Widgets */}
        {isMadMode && (
          <div className="mt-20 space-y-6">
            <RealtimeVisitorMap />
            <BigOPlayground />
          </div>
        )}
      </div>
    </section>
  );
}
