import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import ShimmerCard from './ShimmerCard';
import { portfolioData } from '../data/portfolio';

export default function Contact() {
  const { personal, contact, socials } = portfolioData;
  const [copyStatus, setCopyStatus] = useState('idle');
  const shouldReduceMotion = useReducedMotion();

  const linkedin = socials.find((s) => s.name === 'LinkedIn');
  const github = socials.find((s) => s.name === 'GitHub');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('failed');
    }
    setTimeout(() => setCopyStatus('idle'), 2000);
  };

  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <ShimmerCard innerClassName="p-8 sm:p-14">
            <div className="mx-auto max-w-3xl text-center">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-zinc-400">
                07 / Get In Touch
              </p>

              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl">
                {contact.heading}
              </h2>

              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg">
                {contact.description}
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
                <a
                  href={`mailto:${personal.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-zinc-800"
                >
                  <Mail className="h-4 w-4" />
                  Send me an email
                </a>

                {linkedin && (
                  <a
                    href={linkedin.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-zinc-300 hover:bg-zinc-50"
                  >
                    <Linkedin className="h-4 w-4" />
                    Connect on LinkedIn
                  </a>
                )}

                {github && (
                  <a
                    href={github.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-zinc-300 hover:bg-zinc-50"
                  >
                    <Github className="h-4 w-4" />
                    Find me on GitHub
                  </a>
                )}
              </div>

              <div className="mt-7 flex justify-center">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="glass-pill inline-flex items-center gap-2 rounded-full border border-zinc-200/80 bg-zinc-50 px-4 py-2 font-mono text-xs text-zinc-600 transition-colors hover:border-zinc-300 hover:text-ink"
                >
                  {copyStatus === 'copied' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#C52A45]" />
                      Copied {personal.email}
                    </>
                  ) : copyStatus === 'failed' ? (
                    <>
                      <Mail className="h-3.5 w-3.5" />
                      Copy unavailable — use the email link above
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      {personal.email}
                    </>
                  )}
                </button>
              </div>
            </div>
          </ShimmerCard>
        </motion.div>
      </div>
    </section>
  );
}
