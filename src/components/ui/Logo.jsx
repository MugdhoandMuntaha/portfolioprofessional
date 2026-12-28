/**
 * Minimalist Gleamy-inspired lowercase wordmark logo with signature #FF7E21 accent slash/dot.
 */
export default function Logo({ className = "h-8 w-auto" }) {
  return (
    <span
      className={`inline-flex items-baseline font-heading font-normal lowercase tracking-[-0.03em] leading-none text-gray-950 dark:text-white select-none ${className}`}
      style={{ fontSize: "1.95rem" }}
    >
      <span className="relative inline-block">
        j
        <span
          aria-hidden="true"
          className="absolute -bottom-[2px] -left-[3px] w-2.5 h-2 rounded-full bg-[#ff7e21] -rotate-12 -z-10 opacity-90"
        />
      </span>
      <span>unaid</span>
      <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#ff7e21] ml-0.5 mb-0.5" />
    </span>
  );
}
