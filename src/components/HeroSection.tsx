"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
  Code2,
  Database,
  BrainCircuit,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function HeroSection() {
  const { personal } = portfolioData;
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % personal.roles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [personal.roles.length]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative z-10 pt-28 pb-20 sm:pt-36 sm:pb-28 lg:pt-40 lg:pb-32"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Status badge */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/25 text-emerald-300 text-xs font-medium mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span>{personal.availability}</span>
            </motion.div>

            {/* Intro & Name */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="text-sm sm:text-base font-mono text-cyan-300 mb-2"
            >
              Hello, I&apos;m
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.08]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {personal.name}
            </motion.h1>

            {/* Animated Role Switcher */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-4 flex flex-wrap items-center gap-2 text-xl sm:text-2xl font-semibold text-slate-300"
            >
              <span>Full Stack Developer &amp;</span>
              <span className="relative inline-flex h-9 items-center overflow-hidden min-w-[240px] sm:min-w-[290px]">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={personal.roles[roleIndex]}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className="bg-gradient-to-r from-cyan-300 via-sky-300 to-indigo-400 bg-clip-text text-transparent font-bold"
                  >
                    {personal.roles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </motion.div>

            {/* Summary */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.26 }}
              className="mt-5 text-base sm:text-lg text-slate-400 leading-relaxed max-w-xl"
            >
              {personal.summary}
            </motion.p>

            {/* Location & Quick Meta */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.3 }}
              className="mt-5 flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-400"
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-cyan-400" />
                {personal.location}
              </span>
              <span className="h-1 w-1 rounded-full bg-slate-600" />
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                B.Tech CSE · GITAM University (CGPA 8.29)
              </span>
            </motion.div>

            {/* Primary CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={() => scrollTo("projects")}
                className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-semibold bg-gradient-to-r from-cyan-400 to-indigo-500 text-slate-950 hover:brightness-110 transition-all shadow-lg shadow-cyan-500/20 cursor-pointer"
              >
                View Projects
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo("contact")}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-semibold bg-white/[0.04] border border-white/[0.12] text-white hover:bg-white/[0.08] hover:border-cyan-400/40 transition-all cursor-pointer"
              >
                Contact Me
              </button>
            </motion.div>

            {/* Social Media Links */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.42 }}
              className="mt-8 flex items-center gap-3"
            >
              <span className="text-xs font-mono uppercase tracking-wider text-slate-500 mr-1">
                Connect
              </span>
              <a
                href={personal.social.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-slate-300 hover:text-cyan-300 hover:border-cyan-400/40 hover:-translate-y-0.5 transition-all"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href={personal.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-slate-300 hover:text-cyan-300 hover:border-cyan-400/40 hover:-translate-y-0.5 transition-all"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href={personal.social.email}
                aria-label="Send email"
                className="p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-slate-300 hover:text-cyan-300 hover:border-cyan-400/40 hover:-translate-y-0.5 transition-all"
              >
                <Mail className="w-5 h-5" />
              </a>
            </motion.div>
          </div>

          {/* Right Profile Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[380px]">
              {/* Glow ring */}
              <div className="absolute -inset-1 rounded-[28px] bg-gradient-to-tr from-cyan-500/30 via-indigo-500/20 to-emerald-400/25 blur-xl opacity-75" />

              <div className="relative glass-card rounded-[26px] p-5 border border-white/10">
                <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#080c15]">
                  <Image
                    src={personal.avatar}
                    alt={`${personal.name} profile illustration`}
                    fill
                    priority
                    className="object-cover"
                  />
                </div>

                {/* Bottom info bar inside profile card */}
                <div className="mt-4 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {personal.name}
                    </p>
                    <p className="text-xs text-slate-400">
                      Python · SQL · ML · Next.js
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-cyan-500/10 text-cyan-300 border border-cyan-400/25">
                    2026 Grad
                  </span>
                </div>
              </div>

              {/* Floating Tech Pill 1 */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl glass-card border border-cyan-400/25 shadow-lg absolute -top-4 -left-6"
              >
                <BrainCircuit className="w-4 h-4 text-cyan-300" />
                <span className="text-xs font-medium text-slate-200">
                  Machine Learning
                </span>
              </motion.div>

              {/* Floating Tech Pill 2 */}
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{
                  duration: 4.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5,
                }}
                className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl glass-card border border-indigo-400/25 shadow-lg absolute -bottom-4 -right-5"
              >
                <Database className="w-4 h-4 text-indigo-300" />
                <span className="text-xs font-medium text-slate-200">
                  Python &amp; SQL
                </span>
              </motion.div>

              {/* Floating Tech Pill 3 */}
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1,
                }}
                className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl glass-card border border-emerald-400/25 shadow-lg absolute top-1/2 -right-8"
              >
                <Code2 className="w-4 h-4 text-emerald-300" />
                <span className="text-xs font-medium text-slate-200">
                  Full Stack
                </span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
