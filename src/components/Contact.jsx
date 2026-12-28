import { useState } from "react";
import { Loader2, Copy, Check, ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon, TwitterIcon, WhatsappIcon } from "./ui/Icons";
import SectionHeading from "./ui/SectionHeading";
import Toast from "./ui/Toast";
import { submitContactMessage } from "../utils/supabaseClient";
import { usePersonalInfo } from "../hooks/useSupabaseData";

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
  const { data: personal } = usePersonalInfo();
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
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSendWhatsApp = () => {
    const senderName = form.name.trim() || "Portfolio Visitor";
    const senderEmail = form.email.trim() || "Not specified";
    const bodyMessage =
      form.message.trim() ||
      "Hi Junaid, I explored your portfolio website and would love to connect with you!";
    const formattedText = `Hello Shah Md Al Junaid!\n\nName: ${senderName}\nEmail: ${senderEmail}\n\nMessage: ${bodyMessage}`;
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(formattedText)}`,
      "_blank",
      "noopener,noreferrer"
    );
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
      setToast({ message: "Message sent! I will get back to you shortly.", type: "success" });
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      setToast({
        message: `Could not send message via Supabase (${error.message}). Try WhatsApp or direct email!`,
        type: "error",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const socialLinks = [
    { icon: GithubIcon, label: "GitHub", url: personal?.social?.github || "https://github.com/MugdhoandMuntaha" },
    { icon: LinkedinIcon, label: "LinkedIn", url: personal?.social?.linkedin || "https://linkedin.com" },
    { icon: TwitterIcon, label: "Twitter / X", url: personal?.social?.twitter || "https://x.com/junaidmugdho" },
    { icon: WhatsappIcon, label: "WhatsApp", url: `https://wa.me/${whatsappNumber}` },
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative py-28 md:py-36 bg-[#fafafa] dark:bg-black text-gray-950 dark:text-white border-t border-black/5 dark:border-white/5 overflow-hidden"
    >
      <div className="absolute inset-0 gleamy-radial-glow pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:pl-[180px] lg:pr-16 relative z-10">
        <SectionHeading
          id="contact-heading"
          title="Contact Us"
          subtitle="Have a project, research collaboration, or engineering role in mind? Let's talk."
          align="left"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-start">
          {/* Left: Direct Details */}
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-3">
              <p className="font-label text-xs uppercase tracking-[0.14em] text-[#ff7e21]">
                Direct Email
              </p>
              <div className="flex items-center gap-2">
                <a
                  href={`mailto:${email}`}
                  className="font-heading text-[16px] sm:text-xl md:text-2xl text-gray-950 dark:text-white hover:text-[#ff7e21] transition-colors whitespace-nowrap truncate"
                >
                  {email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-gray-500 dark:text-[#cbcbcb] hover:text-[#ff7e21] transition-colors cursor-pointer shrink-0"
                >
                  {copiedEmail ? <Check size={17} className="text-[#ff7e21]" /> : <Copy size={17} />}
                </button>
              </div>
            </div>

            <div className="space-y-2 border-t border-black/10 dark:border-white/10 pt-8">
              <p className="font-label text-xs uppercase tracking-[0.14em] text-gray-500 dark:text-[#7e7e7e]">
                Location
              </p>
              <p className="font-heading text-lg text-gray-950 dark:text-white">{location}</p>
              <p className="font-label text-xs uppercase tracking-[0.1em] text-gray-500 dark:text-[#cbcbcb]">
                Timezone GMT+6 • Remote &amp; On-Site Available
              </p>
            </div>

            <div className="space-y-4 border-t border-black/10 dark:border-white/10 pt-8">
              <p className="font-label text-xs uppercase tracking-[0.14em] text-gray-500 dark:text-[#7e7e7e]">
                Social Channels
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[40px] inline-flex items-center gap-2 font-label text-xs uppercase tracking-[0.1em] text-gray-800 dark:text-white hover:text-[#ff7e21] transition-colors"
                    >
                      <Icon size={15} />
                      <span>{social.label}</span>
                      <ArrowUpRight size={12} className="text-[#ff7e21]" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Clean Underline Editorial Form */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="space-y-8" noValidate>
              <div className="grid sm:grid-cols-2 gap-8">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-label text-[11px] uppercase tracking-[0.14em] text-gray-500 dark:text-[#7e7e7e] mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Alex Morgan"
                    className={`w-full py-3 bg-transparent border-b text-base text-gray-950 dark:text-white placeholder-gray-400 dark:placeholder-white/25 outline-none transition-colors ${
                      errors.name
                        ? "border-red-500"
                        : "border-black/20 dark:border-white/25 focus:border-[#ff7e21]"
                    }`}
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1.5 text-xs text-red-500">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-label text-[11px] uppercase tracking-[0.14em] text-gray-500 dark:text-[#7e7e7e] mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    value={form.email}
                    onChange={handleChange}
                    placeholder="alex@studio.com"
                    className={`w-full py-3 bg-transparent border-b text-base text-gray-950 dark:text-white placeholder-gray-400 dark:placeholder-white/25 outline-none transition-colors ${
                      errors.email
                        ? "border-red-500"
                        : "border-black/20 dark:border-white/25 focus:border-[#ff7e21]"
                    }`}
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1.5 text-xs text-red-500">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label
                    htmlFor="contact-message"
                    className="font-label text-[11px] uppercase tracking-[0.14em] text-gray-500 dark:text-[#7e7e7e]"
                  >
                    Message
                  </label>
                  <span className="font-label text-[11px] text-gray-400">
                    {form.message.length} chars
                  </span>
                </div>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  aria-invalid={Boolean(errors.message)}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project, idea, or research inquiry..."
                  className={`w-full py-3 bg-transparent border-b text-base text-gray-950 dark:text-white placeholder-gray-400 dark:placeholder-white/25 outline-none resize-none transition-colors ${
                    errors.message
                      ? "border-red-500"
                      : "border-black/20 dark:border-white/25 focus:border-[#ff7e21]"
                  }`}
                />
                {errors.message && (
                  <p role="alert" className="mt-1.5 text-xs text-red-500">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2.5 font-label text-xs uppercase tracking-[0.14em] px-8 py-4 bg-[#ff7e21] text-black font-medium hover:bg-gray-950 hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors cursor-pointer disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={15} className="animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message <ArrowUpRight size={15} />
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleSendWhatsApp}
                  className="inline-flex items-center gap-2 font-label text-xs uppercase tracking-[0.14em] px-6 py-4 border border-black/20 dark:border-white/25 text-gray-950 dark:text-white hover:border-[#ff7e21] hover:text-[#ff7e21] transition-colors cursor-pointer"
                >
                  <WhatsappIcon size={16} />
                  WhatsApp
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
      )}
    </section>
  );
}
