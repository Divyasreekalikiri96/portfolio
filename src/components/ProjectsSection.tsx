"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Github,
  ExternalLink,
  X,
  CheckCircle2,
  Layers,
  Sparkles,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { ProjectItem } from "@/types/portfolio";
import { FadeIn, SectionHeader } from "@/components/ui/MotionPrimitives";

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="relative z-10 py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Projects"
          title="Featured AI, Machine Learning & Web Builds"
          description="Applied machine learning pipelines, computer vision word-image retrieval, and full-stack analytics interfaces."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {portfolioData.projects.map((project, idx) => (
            <FadeIn key={project.id} delay={idx * 0.08}>
              <article className="group glass-card glass-card-hover rounded-2xl overflow-hidden flex flex-col h-full">
                {/* Preview Image */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0a101d] border-b border-white/[0.07]">
                  <Image
                    src={project.image}
                    alt={`${project.title} preview`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07090e]/80 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-[#07090e]/80 backdrop-blur-md border border-white/15 text-cyan-300">
                      {project.category}
                    </span>
                  </div>
                  {project.isEditableSample && (
                    <span className="absolute top-3 right-3 px-2 py-1 rounded-lg text-[10px] font-mono bg-indigo-500/20 border border-indigo-400/30 text-indigo-200 backdrop-blur-md">
                      Editable Sample
                    </span>
                  )}
                </div>

                {/* Body */}
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-lg sm:text-xl font-bold text-white leading-snug group-hover:text-cyan-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-400 leading-relaxed flex-1">
                    {project.description}
                  </p>

                  {/* Tech Pills */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-white/[0.04] border border-white/[0.08] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="mt-6 pt-4 border-t border-white/[0.07] flex items-center gap-3">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium bg-white/[0.04] border border-white/[0.1] text-slate-200 hover:bg-white/[0.09] hover:text-white transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      GitHub
                    </a>

                    {project.demoUrl ? (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-gradient-to-r from-cyan-500/90 to-indigo-500/90 text-slate-950 hover:brightness-110 transition-all"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Live Demo
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="flex-1 inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-gradient-to-r from-cyan-500/90 to-indigo-500/90 text-slate-950 hover:brightness-110 transition-all cursor-pointer"
                      >
                        <Layers className="w-4 h-4" />
                        Live Demo
                      </button>
                    )}
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>

      {/* Interactive Case Study / Live Preview Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card w-full max-w-2xl rounded-2xl overflow-hidden border border-white/15 shadow-2xl"
            >
              <div className="relative h-52 sm:h-64 w-full bg-[#0a101d] border-b border-white/[0.08]">
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  fill
                  className="object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close preview"
                  className="absolute top-4 right-4 p-2 rounded-xl bg-black/60 border border-white/15 text-slate-200 hover:text-white hover:bg-black/80 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex items-center gap-2 text-xs font-mono text-cyan-300 mb-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{selectedProject.category} · Interactive Overview</span>
                </div>
                <h3
                  id="project-modal-title"
                  className="text-xl sm:text-2xl font-bold text-white"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
                  {selectedProject.description}
                </p>

                <div className="mt-5">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                    Key Implementation Highlights
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-sm text-slate-300"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-white/[0.08]">
                  <p className="text-xs text-slate-400">
                    Add a hosted <code className="text-cyan-300">demoUrl</code> in{" "}
                    <code className="text-cyan-300">src/data/portfolio.ts</code> to link directly.
                  </p>
                  <div className="flex items-center gap-3">
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-cyan-400 text-slate-950 hover:brightness-110 transition-all"
                    >
                      <Github className="w-4 h-4" />
                      View Source
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
