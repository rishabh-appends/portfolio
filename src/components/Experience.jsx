import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Trophy,
  Users,
  CalendarDays,
  Briefcase,
  Award,
  Star,
} from 'lucide-react';
import ShimmerCard from './ShimmerCard';
import { portfolioData } from '../data/portfolio';

const sectionIcons = {
  Hackathons: Trophy,
  'Collaborative Projects': Users,
  'Technical Events': CalendarDays,
  Internships: Briefcase,
  Certifications: Award,
  Achievements: Star,
};

export default function Experience() {
  const [activeFilter, setActiveFilter] = useState('all');
  const shouldReduceMotion = useReducedMotion();
  const filters = [
    { id: 'all', label: 'All' },
    { id: 'highlights', label: 'Highlights' },
    { id: 'in-progress', label: 'In Progress' },
  ];
  const experience = portfolioData.experience.filter((block) => {
    if (activeFilter === 'highlights') return block.active;
    if (activeFilter === 'in-progress') return !block.active;
    return true;
  });

  return (
    <section id="experience" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-zinc-400">
              05 / Journey & Milestones
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl">
              BEYOND THE CODE
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base">
              Hackathons, collaborative building, and space for the milestones ahead.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter experience"
            className="inline-flex w-fit items-center gap-1 rounded-full border border-zinc-200 bg-white p-1 shadow-sm"
          >
            {filters.map((filter) => (
              <button
                key={filter.id}
                type="button"
                aria-pressed={activeFilter === filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  activeFilter === filter.id
                    ? 'bg-ink text-white'
                    : 'text-zinc-600 hover:bg-zinc-50 hover:text-ink'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {experience.map((block, idx) => {
            const Icon = sectionIcons[block.section] || Star;
            return (
              <motion.div
                key={block.section}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
              >
                <ShimmerCard className="h-full" innerClassName="p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
                      {block.section}
                    </span>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl border border-zinc-200/80 bg-zinc-50 text-zinc-700 transition-transform duration-300 group-hover:scale-110">
                      <Icon className="h-4 w-4" />
                    </span>
                  </div>

                  {block.active && block.items ? (
                    <div className="mt-5 space-y-4">
                      {block.items.map((item) => (
                        <div key={item.title}>
                          <h3 className="font-display text-lg font-bold text-ink">
                            {item.title}
                          </h3>
                          {item.context && (
                            <p className="mt-1 text-xs font-semibold text-violet-600">
                              {item.context}
                            </p>
                          )}
                          <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                            {item.detail}
                          </p>
                          {item.link && (
                            <a
                              href={item.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-ink underline decoration-zinc-200 underline-offset-4 transition-colors hover:text-violet-700 hover:decoration-violet-500"
                            >
                              {item.linkLabel}
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </a>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="mt-5 rounded-2xl border border-dashed border-zinc-200 bg-zinc-50/60 p-4">
                      <p className="text-sm leading-relaxed text-zinc-500">
                        {block.placeholder}
                      </p>
                    </div>
                  )}
                </ShimmerCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
