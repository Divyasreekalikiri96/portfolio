"use client";

import { Briefcase, Calendar, MapPin, CheckCircle2 } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { FadeIn, SectionHeader } from "@/components/ui/MotionPrimitives";

export function ExperienceSection() {
  return (
    <section id="experience" className="relative z-10 py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Experience"
          title="Industry Internship & Engineering Journey"
          description="Practical experience building supervised machine learning models, preparing clean datasets, and engineering full-stack projects."
        />

        <div className="relative pl-6 sm:pl-10">
          {/* Vertical Timeline Spine */}
          <div
            aria-hidden="true"
            className="absolute left-2 sm:left-4 top-2 bottom-2 w-px bg-gradient-to-b from-cyan-400/70 via-indigo-400/40 to-transparent"
          />

          <div className="space-y-8">
            {portfolioData.experiences.map((exp, idx) => (
              <FadeIn key={exp.id} delay={idx * 0.1}>
                <div className="relative">
                  {/* Timeline Node */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[22px] sm:-left-[30px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 ${
                      exp.isPlaceholder
                        ? "border-indigo-400 bg-[#07090e]"
                        : "border-cyan-400 bg-cyan-400/30 shadow-[0_0_12px_rgba(34,211,238,0.6)]"
                    }`}
                  />

                  <article className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5 mb-2">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono bg-cyan-500/10 text-cyan-300 border border-cyan-400/25">
                            <Briefcase className="w-3.5 h-3.5" />
                            {exp.type}
                          </span>
                          {exp.isPlaceholder && (
                            <span className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-white/[0.05] text-slate-400 border border-white/[0.08]">
                              Editable in portfolio.ts
                            </span>
                          )}
                        </div>
                        <h3 className="text-xl sm:text-2xl font-bold text-white">
                          {exp.designation}
                        </h3>
                        <p className="text-base font-medium text-indigo-300 mt-0.5">
                          {exp.company}
                        </p>
                      </div>

                      <div className="flex flex-col sm:items-end gap-1.5 text-xs sm:text-sm text-slate-400 shrink-0">
                        <span className="inline-flex items-center gap-1.5 font-mono text-slate-200">
                          <Calendar className="w-4 h-4 text-cyan-400" />
                          {exp.duration}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-slate-500" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    <ul className="mt-6 space-y-2.5">
                      {exp.responsibilities.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm sm:text-[15px] text-slate-300 leading-relaxed"
                        >
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 pt-5 border-t border-white/[0.07] flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-lg text-xs font-mono bg-white/[0.04] border border-white/[0.08] text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </article>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
