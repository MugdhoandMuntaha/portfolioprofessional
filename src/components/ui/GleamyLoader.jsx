import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Minimalist Gleamy Loading Screen mirroring Figma frame 1:489 ("Loading Page").
 * Fast 1.05s reveal; automatically skipped for crawlers and subsequent visits in the session.
 */
export default function GleamyLoader() {
  const [show, setShow] = useState(() => {
    if (typeof window === "undefined") return false;
    if (
      typeof navigator !== "undefined" &&
      /bot|googlebot|crawler|spider|robot|crawling|lighthouse/i.test(navigator.userAgent)
    ) {
      return false;
    }
    return !sessionStorage.getItem("gleamy-intro-seen");
  });

  useEffect(() => {
    if (!show) return;
    const timer = setTimeout(() => {
      setShow(false);
      sessionStorage.setItem("gleamy-intro-seen", "true");
    }, 1050);
    return () => clearTimeout(timer);
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: "easeInOut" }}
          className="fixed inset-0 z-[100000] bg-black text-white flex items-center justify-center overflow-hidden select-none"
        >
          {/* Ambient glow matching Ellipse 2 */}
          <div className="absolute inset-0 gleamy-radial-glow pointer-events-none" />

          {/* Giant outlined watermark letter */}
          <motion.span
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            aria-hidden="true"
            className="font-heading lowercase text-[260px] sm:text-[380px] leading-none text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.14)]"
          >
            j
          </motion.span>

          {/* Centered brand wordmark with signature orange slash */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="absolute flex items-baseline font-heading text-4xl sm:text-6xl font-normal tracking-[-0.02em] lowercase"
          >
            <span>junaid</span>
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#ff7e21] ml-1 mb-1" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
