import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Github, Linkedin, Mail, Twitter } from 'lucide-react';
import ShimmerCard from './ShimmerCard';
import { portfolioData } from '../data/portfolio';

const socialIconMap = {
  GitHub: Github,
  LinkedIn: Linkedin,
  'X / Twitter': Twitter,
  Email: Mail,
};

export default function SocialLinks() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="socials" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-zinc-400">
            06 / Online Presence
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl">
            FIND ME AROUND THE INTERNET
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base">
            Always happy to connect with fellow builders, students, and developers.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {portfolioData.socials.map((social, idx) => {
            const Icon = socialIconMap[social.name] || ArrowUpRight;
            return (
              <motion.div
                key={social.name}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
              >
                <ShimmerCard
                  as="a"
                  href={social.url}
                  target={social.external ? '_blank' : undefined}
                  rel={social.external ? 'noopener noreferrer' : undefined}
                  className="block h-full"
                  innerClassName="p-6"
                >
                  <div className="flex h-full flex-col justify-between gap-6">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-zinc-200 bg-zinc-50 text-ink transition-transform duration-300 group-hover:scale-110">
                        <Icon className="h-5 w-5" />
                      </span>
                      <ArrowUpRight className="h-5 w-5 text-zinc-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
                    </div>

                    <div>
                      <h3 className="font-display text-lg font-bold text-ink">
                        {social.name}
                      </h3>
                      <p className="mt-1 truncate text-xs font-medium text-zinc-500">
                        {social.username}
                      </p>
                      <p className="mt-2.5 text-xs leading-relaxed text-zinc-600">
                        {social.description}
                      </p>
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
