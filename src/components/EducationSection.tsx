"use client";

import { GraduationCap, Award, Calendar, MapPin } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { FadeIn, SectionHeader } from "@/components/ui/MotionPrimitives";

export function EducationSection() {
  return (
    <section id="education" className="relative z-10 py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Education & Certifications"
          title="Academic Foundation & Continuous Learning"
          description="Computer Science & Engineering coursework paired with verified certifications in Python and Machine Learning."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Education Cards (Left 7 cols) */}
          <div className="lg:col-span-7 space-y-5">
            {portfolioData.education.map((edu, idx) => (
              <FadeIn key={edu.id} delay={idx * 0.08}>
                <article className="glass-card glass-card-hover rounded-2xl p-6">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="flex items-start gap-3.5">
                      <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-400/25 text-cyan-300 shrink-0 mt-0.5">
                        <GraduationCap className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white">
                          {edu.degree}
                        </h3>
                        <p className="text-sm font-medium text-cyan-300">
                          {edu.field}
                        </p>
                        <p className="text-sm text-slate-300 mt-1">
                          {edu.institution}
                        </p>
                      </div>
                    </div>

                    <div className="flex sm:flex-col items-center sm:items-end gap-2 shrink-0">
                      <span className="px-3 py-1 rounded-lg text-xs font-mono font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-400/25">
                        {edu.grade}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400">
                        <Calendar className="w-3.5 h-3.5 text-slate-500" />
                        {edu.year}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-1.5 text-xs text-slate-400">
                    <MapPin className="w-3.5 h-3.5 text-slate-500" />
                    <span>{edu.location}</span>
                  </div>

                  {edu.highlights && edu.highlights.length > 0 && (
                    <ul className="mt-3 pt-3 border-t border-white/[0.06] space-y-1">
                      {edu.highlights.map((note) => (
                        <li
                          key={note}
                          className="text-xs sm:text-sm text-slate-400 leading-relaxed"
                        >
                          {note}
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              </FadeIn>
            ))}
          </div>

          {/* Certifications Panel (Right 5 cols) */}
          <div className="lg:col-span-5">
            <FadeIn delay={0.15} className="h-full">
              <div className="glass-card rounded-2xl p-6 sm:p-7 h-full flex flex-col">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-400/25 text-indigo-300">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">
                      Certifications
                    </h3>
                    <p className="text-xs text-slate-400">
                      Verified technical credentials
                    </p>
                  </div>
                </div>

                <div className="space-y-4 flex-1">
                  {portfolioData.certifications.map((cert) => (
                    <div
                      key={cert.id}
                      className="rounded-xl bg-white/[0.03] border border-white/[0.07] p-4 hover:border-indigo-400/30 transition-colors"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-sm sm:text-base font-semibold text-white">
                          {cert.title}
                        </h4>
                        <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-indigo-500/15 text-indigo-300 border border-indigo-400/25 shrink-0">
                          {cert.year}
                        </span>
                      </div>
                      <p className="text-xs font-medium text-cyan-300 mt-1">
                        {cert.issuer}
                      </p>
                      <p className="text-xs sm:text-sm text-slate-400 mt-2 leading-relaxed">
                        {cert.credentialNote}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-5 border-t border-white/[0.07]">
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Continuously expanding expertise across Python backend engineering, SQL query optimization, and scalable full-stack web architecture.
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
