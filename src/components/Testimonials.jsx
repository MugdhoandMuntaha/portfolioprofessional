import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import { supabase } from "../utils/supabaseClient";

const defaultTestimonials = [
  {
    id: "def-1",
    name: "Dr. Farhana Yasmin",
    role: "Associate Professor & AI Researcher",
    company: "Dept. of Computer Science",
    text: "Shah Md Al Junaid demonstrates exceptional mastery in building production-ready Machine Learning pipelines and full-stack web architectures. His work on real-time face verification systems and specialized RAG applications displays deep technical rigor.",
  },
  {
    id: "def-2",
    name: "Tanvir Ahmed",
    role: "Senior Full-Stack Lead",
    company: "TechVerse Solutions",
    text: "A remarkably fast learner and proactive systems architect. Junaid's ability to seamlessly bridge high-performance Python FastAPI microservices with modern React interfaces makes him an outstanding collaborator.",
  },
  {
    id: "def-3",
    name: "Ayesha Rahman",
    role: "Product Manager",
    company: "Innovate AI Labs",
    text: "Junaid's commitment to clean code, modular architecture, and refined user interfaces is top-notch. He reliably delivers robust end-to-end solutions ahead of schedule.",
  },
];

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState(defaultTestimonials);
  const [activeIndex, setActiveIndex] = useState(0);
  const autoPlayRef = useRef(null);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const { data, error } = await supabase
          .from("testimonials")
          .select("*")
          .eq("visible", true)
          .order("created_at", { ascending: false });

        if (!error && data && data.length > 0) {
          setTestimonials(data);
        }
      } catch {
        // Keep default editorial testimonials
      }
    };
    fetchTestimonials();
  }, []);

  useEffect(() => {
    if (testimonials.length <= 1) return;
    autoPlayRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 6500);
    return () => clearInterval(autoPlayRef.current);
  }, [testimonials.length]);

  const goTo = (index) => {
    setActiveIndex(index);
    clearInterval(autoPlayRef.current);
    autoPlayRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 6500);
  };

  const current = testimonials[activeIndex] || defaultTestimonials[0];

  return (
    <section
      id="testimonials"
      className="relative py-28 md:py-36 bg-[#f3f3f3] dark:bg-[#080808] text-gray-950 dark:text-white border-t border-black/5 dark:border-white/5 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:pl-[180px] lg:pr-16">
        <SectionHeading title="Endorsements" align="left" />

        <div className="max-w-4xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="space-y-8"
            >
              <blockquote className="font-heading font-normal text-2xl sm:text-3xl md:text-[34px] leading-[1.55] tracking-[0.01em] text-gray-950 dark:text-white">
                &ldquo;{current.text}&rdquo;
              </blockquote>

              <div className="flex items-center gap-4 pt-2">
                <span aria-hidden="true" className="w-8 h-[2px] bg-[#ff7e21]" />
                <div>
                  <p className="font-heading text-base uppercase tracking-[0.06em] text-gray-950 dark:text-white">
                    {current.name}
                  </p>
                  <p className="font-label text-xs uppercase tracking-[0.1em] text-gray-500 dark:text-[#7e7e7e] mt-0.5">
                    {current.role}
                    {current.company ? ` • ${current.company}` : ""}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {testimonials.length > 1 && (
            <div className="flex items-center gap-6 mt-12 pt-6 border-t border-black/10 dark:border-white/10">
              <button
                type="button"
                onClick={() => goTo((activeIndex - 1 + testimonials.length) % testimonials.length)}
                aria-label="Previous testimonial"
                className="p-2.5 border border-black/15 dark:border-white/20 text-gray-800 dark:text-white hover:border-[#ff7e21] hover:text-[#ff7e21] transition-colors cursor-pointer"
              >
                <ChevronLeft size={18} />
              </button>

              <div className="flex items-center gap-1">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={`Go to testimonial ${i + 1}`}
                    className="min-h-[44px] px-1.5 inline-flex items-center justify-center cursor-pointer group"
                  >
                    <span
                      className={`block transition-all duration-300 h-[3px] ${
                        i === activeIndex
                          ? "w-10 bg-[#ff7e21]"
                          : "w-4 bg-black/20 dark:bg-white/20 group-hover:bg-[#ff7e21]/60"
                      }`}
                    />
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => goTo((activeIndex + 1) % testimonials.length)}
                aria-label="Next testimonial"
                className="p-2.5 border border-black/15 dark:border-white/20 text-gray-800 dark:text-white hover:border-[#ff7e21] hover:text-[#ff7e21] transition-colors cursor-pointer"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
