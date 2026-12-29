import React from 'react';
import { ArrowUp, Github, Linkedin, Twitter } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export default function Footer() {
  const year = new Date().getFullYear();
  const github = portfolioData.socials.find((s) => s.name === 'GitHub');
  const linkedin = portfolioData.socials.find((s) => s.name === 'LinkedIn');
  const twitter = portfolioData.socials.find((s) => s.name === 'X / Twitter');

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-zinc-200/80 bg-white/70 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 sm:flex-row sm:px-8">
        <div className="text-center sm:text-left">
          <p className="font-mono text-xs font-semibold tracking-[0.2em] text-ink">
            DESIGNED &amp; BUILT BY RISHABH GUPTA
          </p>
          <p className="mt-1 text-xs text-zinc-500">
            &copy; {year} Rishabh Gupta. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {github && (
            <a
              href={github.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-zinc-300 hover:text-ink"
            >
              <Github className="h-4 w-4" />
            </a>
          )}
          {linkedin && (
            <a
              href={linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-zinc-300 hover:text-ink"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          )}
          {twitter && (
            <a
              href={twitter.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X / Twitter"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-zinc-300 hover:text-ink"
            >
              <Twitter className="h-4 w-4" />
            </a>
          )}

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="ml-2 inline-flex h-10 items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-4 text-xs font-semibold text-ink transition-colors hover:border-zinc-300 hover:bg-zinc-100"
          >
            Top
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
