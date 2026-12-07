"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Layout,
  ServerCog,
  Database,
  Wrench,
  Sparkles,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SkillCategoryKey } from "@/types/portfolio";
import { FadeIn, SectionHeader } from "@/components/ui/MotionPrimitives";

const categoryIcons: Record<SkillCategoryKey, typeof Code2> = {
  languages: Code2,
  frontend: Layout,
  backend: ServerCog,
  databases: Database,
  tools: Wrench,
};

const accentStyles = {
  cyan: {
    icon: "text-cyan-300 bg-cyan-500/10 border-cyan-400/25",
    badge: "bg-cyan-500/15 text-cyan-300 border-cyan-400/25",
  },
  indigo: {
    icon: "text-indigo-300 bg-indigo-500/10 border-indigo-400/25",
    badge: "bg-indigo-500/15 text-indigo-300 border-indigo-400/25",
  },
  emerald: {
    icon: "text-emerald-300 bg-emerald-500/10 border-emerald-400/25",
    badge: "bg-emerald-500/15 text-emerald-300 border-emerald-400/25",
  },
  amber: {
    icon: "text-amber-300 bg-amber-500/10 border-amber-400/25",
    badge: "bg-amber-500/15 text-amber-300 border-amber-400/25",
  },
  sky: {
    icon: "text-sky-300 bg-sky-500/10 border-sky-400/25",
    badge: "bg-sky-500/15 text-sky-300 border-sky-400/25",
  },
};

export function SkillsSection() {
  const [selectedFilter, setSelectedFilter] = useState<SkillCategoryKey | "all">("all");

  const categories =
    selectedFilter === "all"
      ? portfolioData.skillCategories
      : portfolioData.skillCategories.filter((c) => c.id === selectedFilter);

  return (
    <section id="skills" className="relative z-10 py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeader
            eyebrow="Technical Skills"
            title="Engineering & Machine Learning Stack"
            description="Organized across programming languages, full-stack web frameworks, ML pipelines, relational databases, and modern developer tooling."
          />

          {/* Interactive Category Filter */}
          <FadeIn className="flex flex-wrap gap-2 mb-2 md:mb-12">
            <button
              type="button"
              onClick={() => setSelectedFilter("all")}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                selectedFilter === "all"
                  ? "bg-cyan-400 text-slate-950 font-semibold"
                  : "bg-white/[0.04] border border-white/[0.08] text-slate-300 hover:bg-white/[0.08]"
              }`}
            >
              All
            </button>
            {portfolioData.skillCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedFilter(cat.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                  selectedFilter === cat.id
                    ? "bg-cyan-400 text-slate-950 font-semibold"
                    : "bg-white/[0.04] border border-white/[0.08] text-slate-300 hover:bg-white/[0.08]"
                }`}
              >
                {cat.title.split(" ")[0]}
              </button>
            ))}
          </FadeIn>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, idx) => {
            const Icon = categoryIcons[category.id];
            const style = accentStyles[category.accent];

            return (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="glass-card glass-card-hover rounded-2xl p-6 flex flex-col"
              >
                <div className="flex items-start gap-3.5 mb-5">
                  <div className={`p-2.5 rounded-xl border ${style.icon}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {category.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {category.subtitle}
                    </p>
                  </div>
                </div>

                <div className="space-y-2.5 mt-auto">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:border-white/[0.14] transition-colors"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-sm font-medium text-slate-200 truncate">
                          {skill.name}
                        </span>
                        {skill.isCoreResume && (
                          <span
                            title="Core resume skill"
                            className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-mono bg-emerald-500/15 text-emerald-300 border border-emerald-400/25 shrink-0"
                          >
                            <Sparkles className="w-2.5 h-2.5" />
                            Core
                          </span>
                        )}
                      </div>
                      <span
                        className={`text-[11px] px-2 py-0.5 rounded-md border shrink-0 ${style.badge}`}
                      >
                        {skill.level}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
