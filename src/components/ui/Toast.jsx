import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, XCircle, X } from "lucide-react";

export default function Toast({ message, type = "success", onClose, duration = 5000 }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onClose, 300);
    }, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const styles = {
    success: {
      border: "border-[#ff7e21]",
      icon: <CheckCircle className="text-[#ff7e21] shrink-0" size={18} />,
    },
    error: {
      border: "border-red-500",
      icon: <XCircle className="text-red-500 shrink-0" size={18} />,
    },
  };

  const s = styles[type] || styles.success;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.25 }}
          className={`fixed bottom-6 right-6 z-[100] flex items-center gap-3 px-5 py-4 bg-[#0a0a0a] border ${s.border} shadow-2xl max-w-sm text-white`}
        >
          {s.icon}
          <p className="font-sans text-xs sm:text-sm font-normal flex-1 text-white">{message}</p>
          <button
            type="button"
            onClick={() => {
              setIsVisible(false);
              setTimeout(onClose, 300);
            }}
            className="text-[#7e7e7e] hover:text-white transition-colors cursor-pointer"
          >
            <X size={15} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
