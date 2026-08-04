import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight, Star, Sparkles } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import ScrollReveal from "./ui/ScrollReveal";
import { supabase } from "../utils/supabaseClient";

const defaultTestimonials = [
  {
    id: "def-1",
    name: "Dr. Farhana Yasmin",
    role: "Associate Professor & AI Researcher",
    company: "Dept. of Computer Science",
    text: "Shah Md Al Junaid demonstrates exceptional mastery in building production-ready Machine Learning pipelines and full-stack web architectures. His work on real-time face verification systems and specialized RAG applications displays deep technical rigor.",
    rating: 5,
  },
  {
    id: "def-2",
    name: "Tanvir Ahmed",
    role: "Senior Full-Stack Lead",
    company: "TechVerse Solutions",
    text: "An remarkably fast learner and proactive systems architect. Junaid's ability to seamlessly bridge high-performance Python FastAPI microservices with modern Next.js interfaces makes him an outstanding collaborator.",
    rating: 5,
  },
  {
    id: "def-3",
    name: "Ayesha Rahman",
    role: "Product Manager",
    company: "Innovate AI Labs",
    text: "Junaid's commitment to clean code, modular architecture, and slick user interfaces is top-notch. He reliably delivers robust end-to-end solutions ahead of schedule.",
    rating: 5,
  },
];

function TestimonialCard({ testimonial }) {
  const initials = testimonial.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="relative p-7 sm:p-9 rounded-3xl bg-white/80 dark:bg-white/5 backdrop-blur-xl border border-gray-200/60 dark:border-white/10 shadow-xl overflow-hidden space-y-6">
      
      {/* Top Header: Quote Icon & Stars */}
      <div className="flex items-center justify-between">
        <div className="p-3 rounded-2xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
          <Quote size={22} />
        </div>

        <div className="flex items-center gap-1 bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-full">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              size={13}
              className={`${
                i < (testimonial.rating || 5)
                  ? "text-amber-400 fill-amber-400"
                  : "text-gray-300 dark:text-gray-700"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Quote Text */}
      <blockquote className="text-gray-700 dark:text-gray-200 text-sm sm:text-base md:text-lg leading-relaxed italic font-serif">
        "{testimonial.text}"
      </blockquote>

      {/* Author Information Footer */}
      <div className="flex items-center gap-4 pt-4 border-t border-gray-100 dark:border-white/5">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-500 to-pink-500 flex items-center justify-center text-white text-sm font-bold shadow-md shrink-0 font-heading">
          {initials}
        </div>
        <div>
          <h4 className="text-base font-bold text-gray-900 dark:text-white font-heading">
            {testimonial.name}
          </h4>
          <p className="text-xs text-indigo-500 dark:text-indigo-400 font-mono mt-0.5">
            {testimonial.role}
            {testimonial.company && ` • ${testimonial.company}`}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const autoPlayRef = useRef(null);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const { data, error } = await supabase
          .from("testimonials")
          .select("*")
          .eq("visible", true)
          .order("created_at", { ascending: false });

        if (error || !data || data.length === 0) {
          setTestimonials(defaultTestimonials);
        } else {
          setTestimonials(data);
        }
      } catch (err) {
        console.warn("Testimonials fetch fallback activated:", err.message);
        setTestimonials(defaultTestimonials);
      } finally {
        setLoading(false);
      }
    };

    fetchTestimonials();
  }, []);

  // Auto-rotate carousel
  useEffect(() => {
    if (testimonials.length <= 1) return;
    autoPlayRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(autoPlayRef.current);
  }, [testimonials.length]);

  const goTo = (index) => {
    setActiveIndex(index);
    clearInterval(autoPlayRef.current);
    autoPlayRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
  };

  const prev = () => goTo((activeIndex - 1 + testimonials.length) % testimonials.length);
  const next = () => goTo((activeIndex + 1) % testimonials.length);

  if (loading) return null;

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-white dark:bg-gray-950 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-b from-indigo-500/5 via-violet-500/5 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        <SectionHeading
          title="What Collaborators Say"
          subtitle="Endorsements, recommendations, and feedback from research advisors, tech leads, and project partners"
        />

        {/* Carousel Container */}
        <ScrollReveal direction="up">
          <div className="relative">
            {/* Animated Active Card */}
            <div className="overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                >
                  <TestimonialCard testimonial={testimonials[activeIndex]} />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation Bar */}
            {testimonials.length > 1 && (
              <div className="flex items-center justify-between mt-6 px-2">
                <button
                  onClick={prev}
                  className="p-3 rounded-2xl bg-gray-100 dark:bg-white/5 border border-gray-200/60 dark:border-white/10 text-gray-600 dark:text-gray-300 hover:text-indigo-500 hover:border-indigo-500/30 transition-all cursor-pointer shadow-sm"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft size={18} />
                </button>

                {/* Pagination Dots */}
                <div className="flex items-center gap-2">
                  {testimonials.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => goTo(i)}
                      className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                        i === activeIndex
                          ? "w-8 bg-gradient-to-r from-indigo-500 to-violet-500"
                          : "w-2.5 bg-gray-300 dark:bg-white/20 hover:bg-gray-400"
                      }`}
                      aria-label={`Go to testimonial ${i + 1}`}
                    />
                  ))}
                </div>

                <button
                  onClick={next}
                  className="p-3 rounded-2xl bg-gray-100 dark:bg-white/5 border border-gray-200/60 dark:border-white/10 text-gray-600 dark:text-gray-300 hover:text-indigo-500 hover:border-indigo-500/30 transition-all cursor-pointer shadow-sm"
                  aria-label="Next testimonial"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
