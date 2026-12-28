import { motion } from "framer-motion";

/**
 * Signature Gleamy editorial CTA button/link featuring the skewed #FF7E21
 * accent ribbon behind crisp Open Sans text (matching Figma Frame 1:253 & 1:355).
 */
export default function GleamyButton({
  children,
  onClick,
  href,
  target,
  rel,
  alwaysShowAccent = true,
  className = "",
  size = "md",
}) {
  const sizeClass =
    size === "sm"
      ? "text-base sm:text-lg"
      : size === "lg"
      ? "text-xl sm:text-2xl"
      : "text-lg sm:text-[22px]";

  const ribbonSize =
    size === "sm"
      ? "w-10 h-3.5"
      : "w-14 h-[17px]";

  const content = (
    <>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-[19.86deg] -skew-x-[12deg] bg-[#ff7e21] transition-all duration-300 ${ribbonSize} ${
          alwaysShowAccent
            ? "opacity-95 group-hover:w-[115%] group-hover:h-[22px] group-hover:-rotate-[6deg]"
            : "opacity-0 scale-75 group-hover:opacity-95 group-hover:scale-100"
        }`}
      />
      <span className="relative z-10 whitespace-nowrap">{children}</span>
    </>
  );

  const sharedClasses = `group relative inline-flex items-center font-sans font-normal capitalize tracking-[0.04em] leading-[1.75] text-gray-900 dark:text-white transition-colors duration-200 cursor-pointer py-1 px-2 ${sizeClass} ${className}`;

  if (href) {
    return (
      <motion.a
        href={href}
        target={target}
        rel={rel}
        whileTap={{ scale: 0.97 }}
        className={sharedClasses}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileTap={{ scale: 0.97 }}
      className={sharedClasses}
    >
      {content}
    </motion.button>
  );
}
