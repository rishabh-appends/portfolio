import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Clock, Github, Layers } from 'lucide-react';
import ShimmerCard from './ShimmerCard';
import { portfolioData } from '../data/portfolio';

export default function Projects() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="projects" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-zinc-400">
              03 / Selected Work
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl">
              THINGS I&apos;VE BUILT
            </h2>
          </div>
          <p className="max-w-sm text-sm text-zinc-500">
            Projects and product concepts exploring cybersecurity, student safety, web development, and connected ecosystems.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {portfolioData.projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className={project.featured ? 'lg:col-span-2' : ''}
            >
              <ShimmerCard className="h-full" innerClassName="flex flex-col">
                <div
                  className={`relative overflow-hidden bg-gradient-to-br ${project.previewTheme} p-6 sm:p-8 ${
                    project.featured ? 'min-h-[220px] sm:min-h-[250px]' : 'min-h-[180px]'
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.38),transparent_55%)]"
                  />
                  <div className="relative flex h-full flex-col justify-between text-white">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-xs font-semibold tracking-[0.2em] text-white/85">
                        PROJECT {project.id}
                      </span>
                      <span className="flex items-center gap-2">
                        {project.status && project.status !== project.badge && (
                          <span className="glass-pill glass-pill--on-accent rounded-full border border-[#F1B5BD]/30 bg-[#541321]/30 px-3 py-1 text-xs font-semibold backdrop-blur-md">
                            {project.status}
                          </span>
                        )}
                        <span className="glass-pill glass-pill--on-accent rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur-md">
                          {project.badge}
                        </span>
                      </span>
                    </div>

                    <div className="mt-10 flex items-end justify-between gap-4">
                      <div>
                        <p className="text-xs font-medium uppercase tracking-[0.16em] text-white/80">
                          {project.category}
                        </p>
                        <h3 className="mt-1 font-display text-2xl font-bold tracking-tight sm:text-4xl">
                          {project.title}
                        </h3>
                      </div>
                      <Layers className="hidden h-8 w-8 text-white/70 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110 sm:block" />
                    </div>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between gap-6 p-6 sm:p-8">
                  <div>
                    <p className="text-sm leading-relaxed text-zinc-600 sm:text-base">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="glass-pill rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-700"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 border-t border-zinc-100 pt-5">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 sm:text-sm"
                      >
                        Live Demo
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    ) : (
                      <span className="glass-pill inline-flex items-center gap-1.5 rounded-full border border-dashed border-zinc-300 bg-zinc-50 px-4 py-2 text-xs font-medium text-zinc-500">
                        <Clock className="h-3.5 w-3.5" />
                        Live Demo — Coming Soon
                      </span>
                    )}

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-5 py-2.5 text-xs font-semibold text-ink transition-colors hover:border-zinc-300 hover:bg-zinc-50 sm:text-sm"
                      >
                        <Github className="h-4 w-4" />
                        GitHub Repo
                      </a>
                    ) : (
                      <span className="glass-pill inline-flex items-center gap-1.5 rounded-full border border-dashed border-zinc-300 bg-zinc-50 px-4 py-2 text-xs font-medium text-zinc-500">
                        <Github className="h-3.5 w-3.5" />
                        Repository — Private / In Progress
                      </span>
                    )}
                  </div>
                </div>
              </ShimmerCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
