import { useScrollspy } from "../../hooks/useScrollspy";

/**
 * Gleamy Left Vertical Rail:
 * - Rotating circular stamp badge ("JUNAID • ENGINEER • CREATOR")
 * - Responsive vertical discipline tags sized cleanly to never clip even at 1280x720
 * - Subtle scrollspy indicator linking disciplines to active sections
 */
const DISCIPLINES = [
  { label: "AI & ML", target: "skills", sections: ["skills", "publications"] },
  { label: "Full-Stack", target: "projects", sections: ["projects", "apps", "github"] },
  { label: "Security", target: "about", sections: ["about", "resume", "contact"] },
];

export default function GleamyRail() {
  const activeSection = useScrollspy();

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 64;
      const y = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: y, behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <aside
      aria-label="Portfolio discipline rail"
      className="hidden xl:flex fixed left-7 2xl:left-8 top-[106px] 2xl:top-[128px] bottom-24 z-30 flex-col items-center justify-start gap-8 2xl:gap-14 pointer-events-none select-none"
    >
      {/* Circular Stamp Badge */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="pointer-events-auto relative w-[76px] h-[76px] 2xl:w-[92px] 2xl:h-[92px] flex items-center justify-center group cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-[#ff7e21]"
        aria-label="Back to top"
        title="Junaid — Engineer"
      >
        <svg
          viewBox="0 0 110 110"
          className="w-full h-full animate-spin-slow text-gray-800 dark:text-white"
        >
          <defs>
            <path
              id="gleamyStampPath"
              d="M 55, 55 m -40, 0 a 40,40 0 1,1 80,0 a 40,40 0 1,1 -80,0"
            />
          </defs>
          <text
            fill="currentColor"
            fontSize="9.2"
            fontFamily="Roboto, sans-serif"
            letterSpacing="3.4"
            className="uppercase"
          >
            <textPath href="#gleamyStampPath" startOffset="0%">
              Junaid • Engineer • Creator •
            </textPath>
          </text>
        </svg>
        <span className="absolute w-10 h-10 2xl:w-12 2xl:h-12 rounded-full bg-gray-900 dark:bg-white text-white dark:text-black flex items-center justify-center font-heading font-semibold text-lg 2xl:text-xl leading-none transition-transform duration-300 group-hover:scale-105">
          j<span className="text-[#ff7e21]">.</span>
        </span>
      </button>

      {/* Vertical Discipline Tags (compact, fully unclipped at 720p) */}
      <div className="flex flex-col items-center gap-7 2xl:gap-10 font-label text-[10px] 2xl:text-[11px] uppercase tracking-[0.14em]">
        {DISCIPLINES.map((item) => {
          const isActive = item.sections.includes(activeSection);
          return (
            <button
              key={item.label}
              type="button"
              onClick={() => scrollTo(item.target)}
              className={`pointer-events-auto cursor-pointer flex flex-col items-center gap-2 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#ff7e21] ${
                isActive
                  ? "text-[#ff7e21]"
                  : "text-gray-500 dark:text-white/70 hover:text-[#ff7e21]"
              }`}
            >
              <span
                aria-hidden="true"
                className={`w-1.5 h-1.5 rounded-full transition-opacity duration-200 ${
                  isActive ? "bg-[#ff7e21] opacity-100" : "bg-white/30 opacity-0"
                }`}
              />
              <span className="vertical-text whitespace-nowrap">{item.label}</span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
