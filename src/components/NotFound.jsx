import { motion } from "framer-motion";
import { Home, ArrowLeft, Search } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "./ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950 relative overflow-hidden px-4">
      {/* Background decoration */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-indigo-500/10 to-violet-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-tl from-pink-500/10 to-indigo-500/10 rounded-full blur-3xl" />

      <div className="relative z-10 text-center max-w-lg mx-auto">
        {/* Animated 404 Number */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="mb-8"
        >
          <h1 className="text-[10rem] sm:text-[12rem] font-black leading-none font-heading bg-gradient-to-br from-indigo-500 via-violet-500 to-purple-500 bg-clip-text text-transparent select-none drop-shadow-2xl">
            404
          </h1>
        </motion.div>

        {/* Glitch line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
          className="h-[2px] w-40 mx-auto bg-gradient-to-r from-transparent via-indigo-500 to-transparent mb-8"
        />

        {/* Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-3 font-heading">
            Page Not Found
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mb-8 text-base leading-relaxed">
            The page you're looking for doesn't exist or has been moved.
            Let's get you back on track.
          </p>
        </motion.div>

        {/* Action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <Link to="/">
            <Button variant="primary" size="lg" icon={Home} iconPosition="left">
              Back to Home
            </Button>
          </Link>
          <button
            onClick={() => window.history.back()}
            className="flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 hover:border-indigo-200 dark:hover:border-indigo-500/30 hover:text-indigo-500 transition-all duration-300"
          >
            <ArrowLeft size={16} />
            Go Back
          </button>
        </motion.div>

        {/* Floating icons decoration */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <motion.div
            animate={{ y: [0, -15, 0], rotate: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-10 left-10 text-indigo-500/20"
          >
            <Search size={32} />
          </motion.div>
          <motion.div
            animate={{ y: [0, 15, 0], rotate: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-20 right-10 text-violet-500/20"
          >
            <Home size={28} />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
