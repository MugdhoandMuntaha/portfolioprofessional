import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Mail, MapPin, Loader2, User, MessageSquare, Copy, Check, Sparkles } from "lucide-react";
import { GithubIcon, LinkedinIcon, TwitterIcon, WhatsappIcon } from "./ui/Icons";
import SectionHeading from "./ui/SectionHeading";
import ScrollReveal from "./ui/ScrollReveal";
import Toast from "./ui/Toast";
import { submitContactMessage } from "../utils/supabaseClient";
import { usePersonalInfo } from "../hooks/useSupabaseData";
import { SectionSkeleton } from "./ui/LoadingSkeleton";

function validateForm({ name, email, message }) {
  const errors = {};
  if (!name.trim()) errors.name = "Name is required";
  if (!email.trim()) {
    errors.email = "Email is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Enter a valid email address";
  }
  if (!message.trim()) {
    errors.message = "Message is required";
  } else if (message.trim().length < 10) {
    errors.message = "Message must be at least 10 characters";
  }
  return errors;
}

export default function Contact() {
  const { data: personal, loading } = usePersonalInfo();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [toast, setToast] = useState(null);

  const email = personal?.email || "junaedalmugdho@gmail.com";
  const location = personal?.location || "Rangpur, Bangladesh";
  const whatsappNumber = "8801700000000";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSendWhatsApp = () => {
    const senderName = form.name.trim() || "Portfolio Visitor";
    const senderEmail = form.email.trim() || "Not specified";
    const bodyMessage = form.message.trim() || "Hi Junaid, I explored your portfolio website and would love to connect with you!";

    const formattedText = `Hello Shah Md Al Junaid! 👋\n\n*Name:* ${senderName}\n*Email:* ${senderEmail}\n\n*Message:* ${bodyMessage}`;
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(formattedText)}`;
    
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm(form);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      await submitContactMessage(form);
      setToast({ message: "Message sent successfully! I will get back to you shortly.", type: "success" });
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      setToast({ message: `Failed to send message: ${error.message}`, type: "error" });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <section id="contact" className="py-24 md:py-32 bg-white dark:bg-gray-950 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <SectionHeading
            title="Get In Touch"
            subtitle="Have a question or want to work together? Drop me a message!"
          />
          <SectionSkeleton type="default" />
        </div>
      </section>
    );
  }

  const socialLinks = [
    { icon: GithubIcon, label: "GitHub", url: personal?.social?.github || "https://github.com", color: "hover:text-white hover:bg-neutral-800" },
    { icon: LinkedinIcon, label: "LinkedIn", url: personal?.social?.linkedin || "https://linkedin.com", color: "hover:text-white hover:bg-blue-600" },
    { icon: TwitterIcon, label: "Twitter", url: personal?.social?.twitter || "https://twitter.com", color: "hover:text-white hover:bg-sky-500" },
    { icon: WhatsappIcon, label: "WhatsApp", url: `https://wa.me/${whatsappNumber}`, color: "hover:text-white hover:bg-emerald-600" },
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-24 md:py-32 bg-white dark:bg-gray-950 relative overflow-hidden"
    >
      {/* Background radial glow decoration */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-gradient-to-t from-indigo-500/10 via-violet-500/5 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        <SectionHeading
          id="contact-heading"
          title="Get In Touch"
          subtitle="Have a question, research proposal, or project idea? Drop me a message!"
        />

        <div className="grid lg:grid-cols-12 gap-8 max-w-6xl mx-auto items-stretch">
          
          {/* Left Column: Bento Contact Info & Socials */}
          <div className="lg:col-span-5 h-full">
            <ScrollReveal direction="left" className="h-full">
              <div className="flex flex-col h-full space-y-5 justify-between">
                
                {/* Email Card with Copy Button */}
                <div className="p-5 rounded-3xl bg-white/70 dark:bg-white/5 backdrop-blur-xl border border-gray-200/60 dark:border-white/10 shadow-lg hover:shadow-indigo-500/5 transition-all group relative overflow-hidden">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3.5">
                      <div className="p-3 rounded-2xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 group-hover:scale-110 transition-transform">
                        <Mail size={18} />
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                          Direct Email
                        </p>
                        <a
                          href={`mailto:${email}`}
                          className="text-xs sm:text-sm font-semibold text-gray-900 dark:text-white hover:text-indigo-500 transition-colors break-all"
                        >
                          {email}
                        </a>
                      </div>
                    </div>

                    <button
                      onClick={handleCopyEmail}
                      className="p-2 rounded-xl bg-gray-100 dark:bg-white/5 border border-gray-200/60 dark:border-white/10 text-gray-500 dark:text-gray-400 hover:text-indigo-500 hover:bg-indigo-500/10 transition-all cursor-pointer"
                      title="Copy email to clipboard"
                    >
                      {copiedEmail ? <Check size={15} className="text-emerald-500" /> : <Copy size={15} />}
                    </button>
                  </div>
                </div>

                {/* Location Card */}
                <div className="p-5 rounded-3xl bg-white/70 dark:bg-white/5 backdrop-blur-xl border border-gray-200/60 dark:border-white/10 shadow-lg transition-all group">
                  <div className="flex items-center gap-3.5">
                    <div className="p-3 rounded-2xl bg-violet-500/10 text-violet-600 dark:text-violet-400 border border-violet-500/20 group-hover:scale-110 transition-transform">
                      <MapPin size={18} />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                        Base Location
                      </p>
                      <p className="text-xs sm:text-sm font-semibold text-gray-900 dark:text-white">
                        {location}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Connect Social Tiles */}
                <div className="p-5 rounded-3xl bg-white/70 dark:bg-white/5 backdrop-blur-xl border border-gray-200/60 dark:border-white/10 shadow-lg space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                      Social Profiles
                    </h4>
                    <span className="flex items-center gap-1.5 text-xs text-emerald-500 font-mono font-medium">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                      Available
                    </span>
                  </div>

                  <div className="grid grid-cols-4 gap-2">
                    {socialLinks.map((social) => {
                      const Icon = social.icon;
                      return (
                        <motion.a
                          key={social.label}
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.06, y: -2 }}
                          whileTap={{ scale: 0.95 }}
                          className={`flex flex-col items-center justify-center p-2.5 rounded-2xl bg-gray-100/60 dark:bg-white/5 border border-gray-200/40 dark:border-white/10 text-gray-600 dark:text-gray-300 transition-all ${social.color}`}
                        >
                          <Icon size={18} />
                          <span className="text-[10px] font-bold mt-1">{social.label}</span>
                        </motion.a>
                      );
                    })}
                  </div>
                </div>

                {/* Google Map Embed Card (Flex fill height to balance right column) */}
                {location && (
                  <div className="w-full flex-1 min-h-[170px] rounded-3xl overflow-hidden border border-gray-200/60 dark:border-white/10 shadow-md group relative">
                    <iframe
                      title="Google Map location"
                      src={`https://maps.google.com/maps?q=${encodeURIComponent(
                        location
                      )}&t=&z=11&ie=UTF8&iwloc=&output=embed`}
                      className="w-full h-full border-0 grayscale dark:invert dark:opacity-75 transition duration-500 group-hover:grayscale-0 dark:group-hover:invert-0 dark:group-hover:opacity-100"
                      allowFullScreen
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200/50 dark:border-white/10 text-[10px] font-bold text-gray-700 dark:text-gray-300 flex items-center gap-1.5 shadow-sm">
                      <Sparkles size={11} className="text-indigo-500" />
                      Live Map View
                    </div>
                  </div>
                )}
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Bento Form Panel */}
          <div className="lg:col-span-7 h-full">
            <ScrollReveal direction="right" className="h-full">
              <div className="p-7 sm:p-9 rounded-3xl bg-white/80 dark:bg-white/5 backdrop-blur-2xl border border-gray-200/60 dark:border-white/10 shadow-xl h-full flex flex-col justify-between space-y-5">
                
                <form onSubmit={handleSubmit} className="flex flex-col justify-between h-full space-y-5" noValidate>
                  
                  <div className="space-y-4">
                    {/* Name Input */}
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1.5"
                      >
                        Your Name
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 dark:text-gray-500">
                          <User size={18} />
                        </div>
                        <input
                          id="contact-name"
                          type="text"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="John Doe"
                          className={`w-full pl-11 pr-4 py-3 rounded-2xl bg-gray-50/80 dark:bg-white/5 border text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 outline-none transition-all duration-200 focus:ring-2 focus:ring-indigo-500/20 ${
                            errors.name
                              ? "border-red-400 dark:border-red-500/60"
                              : "border-gray-200 dark:border-white/10 focus:border-indigo-500 dark:focus:border-indigo-500"
                          }`}
                        />
                      </div>
                      {errors.name && (
                        <p className="mt-1 text-xs font-medium text-red-500">{errors.name}</p>
                      )}
                    </div>

                    {/* Email Input */}
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1.5"
                      >
                        Email Address
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 dark:text-gray-500">
                          <Mail size={18} />
                        </div>
                        <input
                          id="contact-email"
                          type="email"
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="john@example.com"
                          className={`w-full pl-11 pr-4 py-3 rounded-2xl bg-gray-50/80 dark:bg-white/5 border text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 outline-none transition-all duration-200 focus:ring-2 focus:ring-indigo-500/20 ${
                            errors.email
                              ? "border-red-400 dark:border-red-500/60"
                              : "border-gray-200 dark:border-white/10 focus:border-indigo-500 dark:focus:border-indigo-500"
                          }`}
                        />
                      </div>
                      {errors.email && (
                        <p className="mt-1 text-xs font-medium text-red-500">{errors.email}</p>
                      )}
                    </div>

                    {/* Message Input (Expanded height) */}
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label
                          htmlFor="contact-message"
                          className="block text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400"
                        >
                          Message
                        </label>
                        <span className="text-[11px] font-mono text-gray-400 dark:text-gray-500">
                          {form.message.length} chars
                        </span>
                      </div>

                      <div className="relative">
                        <div className="absolute top-3.5 left-0 pl-4 pointer-events-none text-gray-400 dark:text-gray-500">
                          <MessageSquare size={18} />
                        </div>
                        <textarea
                          id="contact-message"
                          name="message"
                          rows={6}
                          value={form.message}
                          onChange={handleChange}
                          placeholder="Tell me about your project, idea, or research inquiry..."
                          className={`w-full pl-11 pr-4 py-3.5 rounded-2xl bg-gray-50/80 dark:bg-white/5 border text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 outline-none transition-all duration-200 focus:ring-2 focus:ring-indigo-500/20 resize-none min-h-[170px] ${
                            errors.message
                              ? "border-red-400 dark:border-red-500/60"
                              : "border-gray-200 dark:border-white/10 focus:border-indigo-500 dark:focus:border-indigo-500"
                          }`}
                        />
                      </div>
                      {errors.message && (
                        <p className="mt-1 text-xs font-medium text-red-500">{errors.message}</p>
                      )}
                    </div>
                  </div>

                  {/* Dual Action Buttons: Send Message + Send via WhatsApp */}
                  <div className="grid sm:grid-cols-2 gap-3 pt-2">
                    
                    {/* Database Submit CTA */}
                    <motion.button
                      type="submit"
                      disabled={isSubmitting}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-indigo-500 via-violet-500 to-indigo-600 hover:from-indigo-600 hover:to-violet-600 text-white font-bold text-sm shadow-md shadow-indigo-500/25 flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-70 font-heading"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 size={16} className="animate-spin" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <Send size={16} />
                          <span>Send Message</span>
                        </>
                      )}
                    </motion.button>

                    {/* Direct WhatsApp CTA */}
                    <motion.button
                      type="button"
                      onClick={handleSendWhatsApp}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 hover:from-emerald-600 hover:to-teal-600 text-white font-bold text-sm shadow-md shadow-emerald-500/20 flex items-center justify-center gap-2 transition-all cursor-pointer font-heading"
                    >
                      <WhatsappIcon size={18} />
                      <span>Send via WhatsApp</span>
                    </motion.button>

                  </div>

                </form>
              </div>
            </ScrollReveal>
          </div>

        </div>
      </div>

      {/* Notification Toast */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </section>
  );
}
