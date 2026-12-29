import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { GraduationCap, MapPin } from 'lucide-react';
import ShimmerCard from './ShimmerCard';
import { portfolioData } from '../data/portfolio';

export default function Education() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="education" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-zinc-400">
            02 / Education
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl">
            THE LEARNING JOURNEY
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base">
            Building a strong foundation in computer science, data science, and engineering.
          </p>
        </div>

        <div className="relative pl-6 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute left-2 top-3 bottom-3 w-[2px] rounded-full bg-gradient-to-b from-[#D96A7B] via-[#C52A45] to-[#541321] opacity-50 sm:left-3"
          />

          {portfolioData.education.map((edu, index) => (
            <motion.div
              key={index}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[22px] top-8 flex h-4 w-4 items-center justify-center rounded-full bg-white ring-4 ring-[#C52A45]/20 sm:-left-[34px]"
              >
                <span className="h-2 w-2 rounded-full bg-[#C52A45]" />
              </span>

              <ShimmerCard innerClassName="p-7 sm:p-10">
                <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
                  <div className="space-y-3">
                    <div className="glass-pill inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3.5 py-1 text-xs font-semibold text-zinc-700">
                      <GraduationCap className="h-3.5 w-3.5 text-[#C52A45]" />
                      {edu.status}
                    </div>

                    <h3 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                      {edu.degree}
                    </h3>

                    <p className="text-base font-semibold text-zinc-800 sm:text-lg">
                      {edu.institution}
                    </p>

                    <p className="text-sm text-zinc-600 sm:text-base">
                      Branch: <span className="font-medium text-ink">{edu.branch}</span>
                    </p>
                  </div>

                  <div className="glass-pill inline-flex shrink-0 items-center gap-1.5 rounded-full border border-zinc-200/80 bg-white px-4 py-2 text-xs font-medium text-zinc-600">
                    <MapPin className="h-3.5 w-3.5 text-zinc-400" />
                    {edu.location}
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
