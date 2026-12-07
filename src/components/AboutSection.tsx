"use client";

import { Cpu, Compass, Layers, Sparkles, CheckCircle2 } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { FadeIn, SectionHeader } from "@/components/ui/MotionPrimitives";

export function AboutSection() {
  const { about } = portfolioData.personal;

  const pillars = [
    {
      title: "Technical Background",
      description: about.background,
      icon: Cpu,
      color: "text-cyan-300 bg-cyan-500/10 border-cyan-400/20",
    },
    {
      title: "Development Interests",
      description: about.interests,
      icon: Compass,
      color: "text-indigo-300 bg-indigo-500/10 border-indigo-400/20",
    },
    {
      title: "Problem-Solving Approach",
      description: about.approach,
      icon: Layers,
      color: "text-emerald-300 bg-emerald-500/10 border-emerald-400/20",
    },
  ];

  return (
    <section id="about" className="relative z-10 py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About Me"
          title="Turning Analytical Thinking Into Dependable Software"
          description={about.introduction}
        />

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* 3 Editorial Pillars */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon;
              const isFullWidth = index === 2;
              return (
                <FadeIn
                  key={pillar.title}
                  delay={index * 0.08}
                  className={isFullWidth ? "sm:col-span-2" : ""}
                >
                  <div className="glass-card glass-card-hover rounded-2xl p-6 h-full">
                    <div
                      className={`inline-flex p-2.5 rounded-xl border ${pillar.color} mb-4`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2">
                      {pillar.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-slate-400 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </FadeIn>
              );
            })}
          </div>

          {/* Right Column: Stats & Soft Skills */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            {/* Quick Highlights Grid */}
            <FadeIn delay={0.15}>
              <div className="glass-card rounded-2xl p-6">
                <h3 className="text-sm font-mono uppercase tracking-wider text-slate-400 mb-4">
                  At a Glance
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {about.stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-3.5 hover:border-cyan-400/25 transition-colors"
                    >
                      <p
                        className="text-xl font-bold text-white"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {stat.value}
                      </p>
                      <p className="text-xs font-medium text-cyan-300 mt-0.5">
                        {stat.label}
                      </p>
                      <p className="text-[11px] text-slate-400 mt-1 leading-snug">
                        {stat.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>

            {/* Soft Skills Card */}
            <FadeIn delay={0.22}>
              <div className="glass-card rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="w-4 h-4 text-cyan-300" />
                  <h3 className="text-sm font-mono uppercase tracking-wider text-slate-300">
                    Core Strengths
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {about.softSkills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white/[0.04] border border-white/[0.08] text-slate-200"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
