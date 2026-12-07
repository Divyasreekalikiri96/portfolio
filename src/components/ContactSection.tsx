"use client";

import { FormEvent, useState } from "react";
import emailjs from "@emailjs/browser";
import {
  Mail,
  Phone,
  Github,
  Linkedin,
  Send,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  Loader2,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { FadeIn, SectionHeader } from "@/components/ui/MotionPrimitives";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const initialForm: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export function ContactSection() {
  const { personal, contact } = portfolioData;
  const [form, setForm] = useState<FormState>(initialForm);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored silently if clipboard is restricted
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) {
      setStatus("error");
      setFeedback("Please fill out all fields before sending your message.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      setStatus("error");
      setFeedback("Please enter a valid email address.");
      return;
    }

    setStatus("sending");
    setFeedback("");

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    try {
      if (serviceId && templateId && publicKey) {
        await emailjs.send(
          serviceId,
          templateId,
          {
            from_name: form.name,
            from_email: form.email,
            subject: form.subject,
            message: form.message,
            to_name: personal.name,
            reply_to: form.email,
          },
          { publicKey }
        );
        setStatus("success");
        setFeedback("Your message has been sent via EmailJS. I will get back to you soon!");
        setForm(initialForm);
      } else {
        // Fallback to Next.js API route when EmailJS keys are not configured
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });

        const data = (await res.json()) as { message?: string; error?: string };
        if (!res.ok) {
          throw new Error(data.error || "Unable to submit contact form.");
        }

        setStatus("success");
        setFeedback(
          data.message ||
            "Message validated! Configure EmailJS keys in .env.local to deliver directly to your inbox."
        );
        setForm(initialForm);
      }
    } catch (err) {
      setStatus("error");
      setFeedback(
        err instanceof Error
          ? err.message
          : "Something went wrong while sending your message. Please try emailing directly."
      );
    }
  };

  return (
    <section id="contact" className="relative z-10 py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Contact"
          title={contact.heading}
          description={contact.subheading}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Direct Contact Details (5 cols) */}
          <FadeIn className="lg:col-span-5 flex flex-col gap-5">
            <div className="glass-card rounded-2xl p-6 sm:p-7 space-y-5">
              <h3 className="text-lg font-bold text-white">Direct Channels</h3>

              {/* Email card */}
              <div className="flex items-center justify-between gap-3 p-4 rounded-xl bg-white/[0.03] border border-white/[0.07]">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-400/25 text-cyan-300 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">Email</p>
                    <a
                      href={personal.social.email}
                      className="text-sm font-medium text-white hover:text-cyan-300 transition-colors truncate block"
                    >
                      {personal.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="p-2 rounded-lg bg-white/[0.05] border border-white/[0.08] text-slate-300 hover:text-white hover:bg-white/[0.1] transition-colors cursor-pointer shrink-0"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Phone card */}
              <div className="flex items-center gap-3 p-4 rounded-xl bg-white/[0.03] border border-white/[0.07]">
                <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-400/25 text-emerald-300 shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-400">Phone</p>
                  <a
                    href={`tel:${personal.phone.replace(/\s+/g, "")}`}
                    className="text-sm font-medium text-white hover:text-emerald-300 transition-colors"
                  >
                    {personal.phone}
                  </a>
                </div>
              </div>

              {/* Social Links */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <a
                  href={personal.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-sm font-medium text-slate-200 hover:border-cyan-400/40 hover:text-white transition-all"
                >
                  <Github className="w-4 h-4 text-cyan-300" />
                  GitHub
                </a>
                <a
                  href={personal.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-sm font-medium text-slate-200 hover:border-indigo-400/40 hover:text-white transition-all"
                >
                  <Linkedin className="w-4 h-4 text-indigo-300" />
                  LinkedIn
                </a>
              </div>
            </div>

            {/* Closing Note */}
            <div className="glass-card rounded-2xl p-6 border border-cyan-400/15">
              <p className="text-xs font-mono uppercase tracking-wider text-cyan-300 mb-2">
                Thank You
              </p>
              <p className="text-sm text-slate-300 leading-relaxed">
                {contact.closingMessage}
              </p>
            </div>
          </FadeIn>

          {/* Contact Form (7 cols) */}
          <FadeIn delay={0.12} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-card rounded-2xl p-6 sm:p-8 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Alex Johnson"
                    className="w-full px-4 py-3 rounded-xl bg-[#090d16] border border-white/[0.1] text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400/60 focus:ring-1 focus:ring-cyan-400/40 transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="alex@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#090d16] border border-white/[0.1] text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400/60 focus:ring-1 focus:ring-cyan-400/40 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Software / ML Role Inquiry"
                  className="w-full px-4 py-3 rounded-xl bg-[#090d16] border border-white/[0.1] text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400/60 focus:ring-1 focus:ring-cyan-400/40 transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Share details about your opportunity, team, or project..."
                  className="w-full px-4 py-3 rounded-xl bg-[#090d16] border border-white/[0.1] text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400/60 focus:ring-1 focus:ring-cyan-400/40 transition-colors resize-y"
                />
              </div>

              {status !== "idle" && feedback && (
                <div
                  role="status"
                  className={`flex items-start gap-2.5 p-3.5 rounded-xl text-xs sm:text-sm border ${
                    status === "success"
                      ? "bg-emerald-500/10 border-emerald-400/30 text-emerald-300"
                      : status === "error"
                        ? "bg-rose-500/10 border-rose-400/30 text-rose-300"
                        : "bg-cyan-500/10 border-cyan-400/30 text-cyan-200"
                  }`}
                >
                  {status === "success" ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  )}
                  <span>{feedback}</span>
                </div>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                <a
                  href={`mailto:${personal.email}?subject=${encodeURIComponent(
                    form.subject || "Portfolio Inquiry"
                  )}`}
                  className="text-xs text-slate-400 hover:text-cyan-300 transition-colors"
                >
                  Prefer your mail app? Open mail client &rarr;
                </a>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-cyan-400 to-indigo-500 text-slate-950 hover:brightness-110 disabled:opacity-60 transition-all shadow-lg shadow-cyan-500/20 cursor-pointer"
                >
                  {status === "sending" ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Send Message
                    </>
                  )}
                </button>
              </div>
            </form>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
