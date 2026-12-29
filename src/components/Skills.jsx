import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Code2, Layout, Wrench, Sparkles } from 'lucide-react';
import ShimmerCard from './ShimmerCard';
import { portfolioData } from '../data/portfolio';

const categoryIcons = {
  Programming: Code2,
  Frontend: Layout,
  'Development Tools': Wrench,
  'AI-Assisted Development': Sparkles,
};

export default function Skills() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="skills" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-zinc-400">
            04 / Capabilities
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl">
            MY TOOLKIT
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base">
            Languages, frontend foundations, developer tools, and AI-assisted workflows I use to learn and build.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {portfolioData.skills.map((group, idx) => {
            const Icon = categoryIcons[group.category] || Code2;
            return (
              <motion.div
                key={group.category}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
              >
                <ShimmerCard className="h-full" innerClassName="p-6 sm:p-8">
                  <div className="flex items-center gap-3">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br ${group.accent} text-white shadow-sm transition-transform duration-300 group-hover:scale-110`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-xl font-bold tracking-tight text-ink">
                      {group.category}
                    </h3>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="glass-pill rounded-2xl border border-zinc-200/90 bg-zinc-50/80 px-4 py-2 text-sm font-medium text-zinc-800 transition-all duration-300 group-hover:border-zinc-300 group-hover:bg-white"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </ShimmerCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
