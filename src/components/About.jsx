import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  User,
  GraduationCap,
  Cpu,
  Calendar,
  Sparkles,
  Compass,
} from 'lucide-react';
import ShimmerCard from './ShimmerCard';
import { portfolioData } from '../data/portfolio';

const iconMap = {
  profile: User,
  education: GraduationCap,
  branch: Cpu,
  year: Calendar,
  interests: Sparkles,
  focus: Compass,
};

export default function About() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="about" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-zinc-400">
            01 / Introduction
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl">
            A LITTLE ABOUT ME
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base">
            A snapshot of who I am, where I study, and what excites me in technology.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-4">
          {portfolioData.aboutBento.map((card, idx) => {
            const Icon = iconMap[card.id] || Sparkles;
            return (
              <motion.div
                key={card.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className={card.span}
              >
                <ShimmerCard className="h-full" innerClassName="p-6 sm:p-7">
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${card.accent} opacity-60 transition-opacity duration-500 group-hover:opacity-100`}
                  />

                  <div className="relative flex h-full flex-col justify-between gap-5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
                        {card.label}
                      </span>
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl border border-zinc-200/80 bg-white/90 text-zinc-700 transition-transform duration-300 group-hover:scale-110 group-hover:text-ink">
                        <Icon className="h-4 w-4" />
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
                        {card.title}
                      </h3>

                      {card.subtitle && (
                        <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                          {card.subtitle}
                        </p>
                      )}

                      {card.description && (
                        <p className="mt-1 text-xs font-medium text-zinc-500">
                          {card.description}
                        </p>
                      )}

                      {card.tags && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {card.tags.map((tag) => (
                            <span
                              key={tag}
                              className="glass-pill rounded-full border border-zinc-200/90 bg-white/90 px-3 py-1 text-xs font-medium text-zinc-700 transition-colors group-hover:border-zinc-300"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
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
