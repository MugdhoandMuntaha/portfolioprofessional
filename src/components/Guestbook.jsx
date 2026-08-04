import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, Send, Loader2, Clock, User } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import ScrollReveal from "./ui/ScrollReveal";
import Toast from "./ui/Toast";
import { supabase } from "../utils/supabaseClient";

function timeAgo(dateStr) {
  const seconds = Math.floor((Date.now() - new Date(dateStr).getTime()) / 1000);
  const intervals = [
    { label: "y", seconds: 31536000 },
    { label: "mo", seconds: 2592000 },
    { label: "d", seconds: 86400 },
    { label: "h", seconds: 3600 },
    { label: "m", seconds: 60 },
  ];
  for (const interval of intervals) {
    const count = Math.floor(seconds / interval.seconds);
    if (count >= 1) return `${count}${interval.label} ago`;
  }
  return "just now";
}

function GuestbookEntry({ entry, index }) {
  const initials = entry.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  // Deterministic gradient colors based on name
  const gradients = [
    "from-indigo-500 to-violet-500",
    "from-emerald-500 to-teal-500",
    "from-rose-500 to-pink-500",
    "from-amber-500 to-orange-500",
    "from-cyan-500 to-blue-500",
    "from-purple-500 to-fuchsia-500",
  ];
  const gradient = gradients[entry.name.length % gradients.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="group p-5 rounded-2xl bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 hover:border-indigo-200 dark:hover:border-indigo-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/5"
    >
      <div className="flex items-start gap-3">
        {/* Avatar */}
        <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center text-white text-xs font-bold shadow-md flex-shrink-0`}>
          {initials}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-sm font-semibold text-gray-900 dark:text-white truncate">
              {entry.name}
            </span>
            <span className="text-[10px] text-gray-400 dark:text-gray-500 flex items-center gap-0.5 flex-shrink-0">
              <Clock size={10} />
              {timeAgo(entry.created_at)}
            </span>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
            {entry.message}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function Guestbook() {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState(null);
  const [tableExists, setTableExists] = useState(true);

  useEffect(() => {
    const fetchEntries = async () => {
      try {
        const { data, error } = await supabase
          .from("guestbook")
          .select("*")
          .eq("visible", true)
          .order("created_at", { ascending: false })
          .limit(30);

        if (error) throw error;
        setEntries(data || []);
      } catch (err) {
        // Table might not exist yet
        console.warn("Guestbook fetch failed (table may not exist yet):", err.message);
        setTableExists(false);
        setEntries([]);
      } finally {
        setLoading(false);
      }
    };

    fetchEntries();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !message.trim() || submitting) return;

    setSubmitting(true);
    try {
      const { data, error } = await supabase
        .from("guestbook")
        .insert([{ name: name.trim(), message: message.trim(), visible: true }])
        .select()
        .single();

      if (error) throw error;

      setEntries((prev) => [data, ...prev]);
      setName("");
      setMessage("");
      setToast({ message: "Thanks for signing the guestbook! 🎉", type: "success" });
    } catch (err) {
      setToast({ message: `Failed to submit: ${err.message}`, type: "error" });
    } finally {
      setSubmitting(false);
    }
  };

  // Don't render if table doesn't exist
  if (!tableExists) return null;

  return (
    <section className="py-24 md:py-32 bg-gray-50 dark:bg-gray-900/50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-violet-500/5 to-transparent rounded-full blur-3xl" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeading
          title="Guestbook"
          subtitle="Leave a message! I'd love to hear from visitors"
        />

        {/* Sign form */}
        <ScrollReveal>
          <form
            onSubmit={handleSubmit}
            className="p-6 rounded-2xl bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 mb-8 space-y-4"
          >
            <div className="flex items-center gap-2 mb-2">
              <MessageSquare size={16} className="text-indigo-500" />
              <h3 className="text-sm font-bold text-gray-900 dark:text-white">Sign the Guestbook</h3>
            </div>

            <div className="grid sm:grid-cols-[1fr_2fr] gap-3">
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                  <User size={14} />
                </span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  required
                  maxLength={50}
                  className="w-full pl-9 pr-4 py-3 rounded-xl text-sm bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white placeholder-gray-400 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all"
                />
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Leave a message..."
                  required
                  maxLength={300}
                  className="flex-1 px-4 py-3 rounded-xl text-sm bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white placeholder-gray-400 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all"
                />
                <button
                  type="submit"
                  disabled={!name.trim() || !message.trim() || submitting}
                  className="px-5 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 text-white text-sm font-semibold hover:from-indigo-600 hover:to-violet-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-md shadow-indigo-500/10 flex items-center gap-2 cursor-pointer"
                >
                  {submitting ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
                  Sign
                </button>
              </div>
            </div>
          </form>
        </ScrollReveal>

        {/* Entries */}
        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-20 rounded-2xl bg-gray-100 dark:bg-white/5 animate-pulse" />
            ))}
          </div>
        ) : entries.length === 0 ? (
          <div className="text-center py-16 bg-white dark:bg-white/2 rounded-3xl border border-gray-100 dark:border-white/10">
            <MessageSquare size={32} className="mx-auto text-gray-300 dark:text-gray-600 mb-3" />
            <p className="text-gray-400 dark:text-gray-500 text-sm font-medium">
              No entries yet. Be the first to sign!
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            <AnimatePresence>
              {entries.map((entry, i) => (
                <GuestbookEntry key={entry.id} entry={entry} index={i} />
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Toast */}
      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
      )}
    </section>
  );
}
