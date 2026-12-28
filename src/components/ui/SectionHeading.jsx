import { motion } from "framer-motion";

/**
 * Gleamy editorial section eyebrow heading matching Figma "ABOUT US", "SERVICES", "PORTFOLIO"
 * with crisp uppercase Poppins text and a 61px hairline underline.
 */
export default function SectionHeading({
  title,
  subtitle,
  align = "left",
  id,
  watermark,
}) {
  const isCenter = align === "center";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className={`relative mb-12 md:mb-16 ${isCenter ? "text-center" : "text-left"}`}
    >
      {watermark && (
        <span
          aria-hidden="true"
          className="hidden md:block absolute -top-20 -left-8 text-[220px] lg:text-[320px] font-heading font-normal leading-none gleamy-outline-text select-none pointer-events-none -z-0"
        >
          {watermark}
        </span>
      )}

      <div className={`relative z-10 flex flex-col ${isCenter ? "items-center" : "items-start"}`}>
        <h2
          id={id}
          className="text-2xl sm:text-3xl md:text-[40px] font-heading font-normal uppercase tracking-[0.04em] leading-[1.35] text-gray-950 dark:text-white"
        >
          {title}
        </h2>

        {/* Signature 61px hairline rule */}
        <span
          aria-hidden="true"
          className="mt-3 block h-[1px] w-[61px] bg-gray-900 dark:bg-white/80"
        />

        {subtitle && (
          <p
            className={`mt-5 text-sm sm:text-base font-sans text-gray-600 dark:text-[#cbcbcb] leading-relaxed ${
              isCenter ? "max-w-2xl mx-auto" : "max-w-xl"
            }`}
          >
            {subtitle}
          </p>
        )}
      </div>
    </motion.div>
  );
}
