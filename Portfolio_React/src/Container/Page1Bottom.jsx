import React from 'react';
import { HERO_STATS, PERSONAL } from '../data/portfolioData';

const Page1Bottom = () => {
  return (
    <div className="w-full flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pt-6 border-t border-white/10 mt-auto">
      {/* Core Stack & Location */}
      <div className="space-y-1">
        <h2 className="text-xs md:text-sm text-zinc-300 font-medium tracking-widest uppercase">
          {PERSONAL.location}
        </h2>
        <h3 className="text-[11px] md:text-xs text-zinc-400 font-mono">
          React • Next.js • TypeScript • Node.js • MongoDB • Redis • Docker
        </h3>
      </div>

      {/* Verified Resume Stats */}
      <div className="flex flex-wrap items-center gap-6 md:gap-8 md:border-l border-zinc-800 md:pl-8">
        {HERO_STATS.map((stat, idx) => (
          <div key={idx}>
            <div className="text-xl md:text-2xl font-black text-white font-display">
              {stat.value}
            </div>
            <div className="text-[10px] text-zinc-400 uppercase tracking-wider font-mono">
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Social Quick Links */}
      <div className="hidden lg:flex items-center gap-3">
        <a
          href={PERSONAL.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="h-10 w-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white hover:border-primary/50 hover:bg-primary/10 transition-all"
        >
          <i className="ri-github-fill text-lg"></i>
        </a>
        <a
          href={PERSONAL.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="h-10 w-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white hover:border-secondary/50 hover:bg-secondary/10 transition-all"
        >
          <i className="ri-linkedin-fill text-lg"></i>
        </a>
        <a
          href={PERSONAL.leetcodeUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LeetCode"
          className="h-10 w-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white hover:border-amber-500/50 hover:bg-amber-500/10 transition-all"
        >
          <i className="ri-code-s-slash-line text-lg"></i>
        </a>
      </div>
    </div>
  );
};

export default Page1Bottom;
