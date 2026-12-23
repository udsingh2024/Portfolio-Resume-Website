import React from 'react';
import { ACHIEVEMENTS, EDUCATION, EXPERIENCE } from '../data/portfolioData';

const Page6 = () => {
  return (
    <section
      id="experience"
      className="min-h-screen bg-[#09090b] text-white py-28 px-4 sm:px-8 md:px-16 lg:px-24 border-b border-white/5 relative overflow-hidden"
    >
      <div className="absolute top-1/4 left-10 h-96 w-96 rounded-full bg-secondary/5 blur-[130px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10 space-y-20">
        {/* Experience & Leadership */}
        <div>
          <div className="flex flex-col mb-12">
            <div className="flex items-center gap-3 mb-2">
              <span className="h-[2px] w-8 bg-gradient-to-r from-primary to-secondary"></span>
              <span className="text-xs font-mono uppercase tracking-widest text-primary font-bold">04 / EXPERIENCE & EDUCATION</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black font-display tracking-tight text-white">
              EXPERIENCE & LEADERSHIP
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {EXPERIENCE.map((item, idx) => (
              <div
                key={idx}
                className="glass-panel p-7 md:p-8 rounded-3xl border border-white/10 hover:border-primary/40 transition-all shadow-2xl relative overflow-hidden"
              >
                <div className={`absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r ${item.color}`}></div>

                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="flex items-center gap-3.5">
                    <div className={`h-12 w-12 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white shadow-lg shrink-0`}>
                      <i className={`${item.icon} text-xl`}></i>
                    </div>
                    <div>
                      <h3 className="text-lg font-bold font-display text-white leading-snug">
                        {item.role}
                      </h3>
                      <p className="text-xs md:text-sm text-zinc-400 font-medium">
                        {item.org}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 mb-5 text-[11px] font-mono">
                  <span className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-300">
                    {item.period}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-primary/10 border border-primary/25 text-primary font-bold">
                    {item.mode}
                  </span>
                </div>

                <ul className="space-y-2.5 text-zinc-300 text-xs md:text-sm leading-relaxed font-sans">
                  {item.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5">
                      <i className="ri-arrow-right-s-fill text-primary text-base mt-0.5 shrink-0"></i>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Education Strip */}
        <div>
          <h3 className="text-2xl font-black font-display tracking-tight text-white mb-6 flex items-center gap-3">
            <i className="ri-graduation-cap-fill text-secondary"></i> EDUCATION
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {EDUCATION.map((edu, idx) => (
              <div
                key={idx}
                className="glass-panel p-6 rounded-2xl border border-white/10 hover:border-secondary/40 transition-colors"
              >
                <span className="text-[11px] font-mono text-secondary font-bold uppercase tracking-wider">
                  {edu.period}
                </span>
                <h4 className="text-base font-bold text-white font-display mt-1">
                  {edu.degree}
                </h4>
                <p className="text-xs text-zinc-400 mt-1 mb-3 leading-relaxed">
                  {edu.institution}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {edu.scores.map((score) => (
                    <span
                      key={score}
                      className="px-2.5 py-1 rounded-md bg-zinc-900/80 border border-white/10 text-[11px] font-mono text-zinc-200"
                    >
                      {score}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements & Certifications */}
        <div>
          <h3 className="text-2xl font-black font-display tracking-tight text-white mb-6 flex items-center gap-3">
            <i className="ri-trophy-fill text-amber-400"></i> ACHIEVEMENTS & CERTIFICATIONS
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {ACHIEVEMENTS.map((item, idx) => (
              <div
                key={idx}
                className="glass-panel p-6 rounded-2xl border border-white/10 hover:border-white/25 transition-all flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className={`h-10 w-10 rounded-xl border flex items-center justify-center ${item.accent}`}>
                      <i className={`${item.icon} text-lg`}></i>
                    </div>
                    <span className={`px-2.5 py-0.5 rounded-full border text-[9px] font-mono font-bold tracking-widest ${item.accent}`}>
                      {item.badge}
                    </span>
                  </div>
                  <h4 className="text-base font-bold font-display text-white">
                    {item.title}
                  </h4>
                  <p className="text-xs text-zinc-400 font-mono mt-0.5">
                    {item.org}
                  </p>
                  <p className="text-xs text-zinc-300 mt-3 leading-relaxed font-sans">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Page6;
