/**
 * Minimalist Gleamy-inspired lowercase wordmark logo with signature #FF7E21 dot.
 */
export default function Logo({ className = "h-8 w-auto" }) {
  return (
    <span
      className={`inline-flex items-baseline font-heading font-normal lowercase tracking-[-0.03em] leading-none text-gray-950 dark:text-white select-none ${className}`}
      style={{ fontSize: "1.95rem" }}
    >
      <span>junaid</span>
      <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#ff7e21] ml-0.5 mb-0.5" />
    </span>
  );
}
