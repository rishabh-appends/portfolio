import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Trophy, Users, CalendarDays, Briefcase, Award, Star } from 'lucide-react';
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
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="experience" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-zinc-400">
            05 / Journey & Milestones
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl">
            BEYOND THE CODE
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {portfolioData.experience.map((block, idx) => {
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
                          <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                            {item.detail}
                          </p>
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
