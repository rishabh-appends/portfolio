import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Github, Linkedin } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export default function Hero() {
  const { personal, socials } = portfolioData;
  const shouldReduceMotion = useReducedMotion();
  const github = socials.find((s) => s.name === 'GitHub');
  const linkedin = socials.find((s) => s.name === 'LinkedIn');

  const fadeUp = (delay = 0) => ({
    initial: shouldReduceMotion ? false : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
  });

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16 sm:pt-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] h-[420px] w-[420px] rounded-full bg-gradient-to-br from-[#541321]/15 via-[#C52A45]/12 to-[#F1B5BD]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-[-10%] h-[360px] w-[360px] rounded-full bg-gradient-to-tr from-[#350D18]/12 via-[#8F1735]/10 to-[#D96A7B]/12 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
        <motion.div
          {...fadeUp(0)}
          className="glass-pill mb-8 inline-flex items-center gap-2.5 rounded-full border border-zinc-200/90 bg-white/90 px-4 py-1.5 text-xs font-medium text-zinc-700 shadow-sm backdrop-blur-md"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D96A7B] opacity-60" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#C52A45]" />
          </span>
          {personal.availability}
        </motion.div>

        <motion.p
          {...fadeUp(0.08)}
          className="font-mono text-xs font-medium uppercase tracking-[0.26em] text-zinc-500 sm:text-sm"
        >
          {personal.intro}
        </motion.p>

        <motion.h1
          {...fadeUp(0.14)}
          className="mt-3 font-display text-5xl font-bold tracking-[-0.04em] text-ink sm:text-7xl lg:text-[5.75rem] lg:leading-[0.98]"
        >
          <span className="block">RISHABH</span>
          <span className="wrapped-text-gradient block">GUPTA</span>
        </motion.h1>

        <motion.p
          {...fadeUp(0.22)}
          className="mt-6 max-w-3xl font-display text-xl font-medium tracking-tight text-zinc-800 sm:text-3xl"
        >
          {personal.tagline}
        </motion.p>

        <motion.p
          {...fadeUp(0.28)}
          className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg"
        >
          {personal.description}
        </motion.p>

        <motion.div
          {...fadeUp(0.36)}
          className="mt-10 flex flex-wrap items-center gap-3.5"
        >
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-zinc-800 hover:shadow-md"
          >
            View Projects
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-6 py-3.5 text-sm font-semibold text-ink shadow-sm transition-all hover:border-zinc-300 hover:bg-zinc-50"
          >
            Let&apos;s Connect
          </a>

          <div className="flex items-center gap-2 pl-1">
            {github && (
              <a
                href={github.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 shadow-sm transition-all hover:-translate-y-0.5 hover:border-zinc-300 hover:text-ink"
              >
                <Github className="h-5 w-5" />
              </a>
            )}
            {linkedin && (
              <a
                href={linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 shadow-sm transition-all hover:-translate-y-0.5 hover:border-zinc-300 hover:text-ink"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            )}
          </div>
        </motion.div>

        <motion.a
          href="#about"
          aria-label="Scroll to About section"
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.65, duration: 0.6 }}
          className="mt-16 inline-flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.2em] text-zinc-400 transition-colors hover:text-ink sm:mt-20"
        >
          <span>Scroll to explore</span>
          <motion.span
            animate={shouldReduceMotion ? undefined : { y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          >
            <ArrowDown className="h-4 w-4" />
          </motion.span>
        </motion.a>
      </div>
    </section>
  );
}
