/**
 * Gleamy Left Vertical Rail:
 * - Rotating circular stamp badge ("JUNAID - ENGINEER") matching Figma node 1:106
 * - Rotated vertical discipline tags matching Figma node 1:102
 */
export default function GleamyRail() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <aside
      aria-label="Portfolio discipline rail"
      className="hidden xl:flex fixed left-8 top-[120px] bottom-24 z-30 flex-col items-center justify-start gap-8 2xl:gap-16 pointer-events-none select-none overflow-hidden"
    >
      {/* Circular Stamp Badge */}
      <button
        type="button"
        onClick={scrollToTop}
        className="pointer-events-auto relative w-[92px] h-[92px] flex items-center justify-center group cursor-pointer"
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
        <span className="absolute w-12 h-12 rounded-full bg-gray-900 dark:bg-white text-white dark:text-black flex items-center justify-center font-heading font-semibold text-xl leading-none transition-transform duration-300 group-hover:scale-105">
          j<span className="text-[#ff7e21]">.</span>
        </span>
      </button>

      {/* Vertical Discipline Tags */}
      <div className="flex flex-col items-center gap-6 2xl:gap-10 font-label text-[11px] uppercase tracking-[0.14em] text-gray-500 dark:text-white/75">
        <span className="vertical-text whitespace-nowrap hover:text-[#ff7e21] transition-colors pointer-events-auto">
          AI &amp; ML Engineering
        </span>
        <span className="vertical-text whitespace-nowrap hover:text-[#ff7e21] transition-colors pointer-events-auto">
          Full-Stack Dev
        </span>
        <span className="vertical-text whitespace-nowrap hover:text-[#ff7e21] transition-colors pointer-events-auto">
          Cybersecurity
        </span>
      </div>
    </aside>
  );
}
