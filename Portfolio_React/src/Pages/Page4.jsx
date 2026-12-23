import React, { useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const Page4 = () => {
  const [activeTab, setActiveTab] = useState(0);

  useGSAP(() => {
    gsap.fromTo(
      '.skills-display-container',
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }
    );
  }, [activeTab]);

  return (
    <section
      id="skills"
      className="min-h-screen bg-[#09090b] text-white py-28 px-4 sm:px-8 md:px-16 lg:px-24 flex flex-col justify-center items-center border-b border-white/5 relative overflow-hidden"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-primary/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl w-full relative z-10">
        {/* Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14 text-left">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="h-[2px] w-8 bg-gradient-to-r from-primary to-secondary"></span>
              <span className="text-xs font-mono uppercase tracking-widest text-primary font-bold">02 / EXPERTISE</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black font-display tracking-tight text-white">
              TECHNICAL SKILLS
            </h2>
          </div>
          <p className="text-zinc-400 text-xs md:text-sm max-w-md">
            Structured strictly to match my engineering stack — from full-stack TypeScript & MERN to automated testing, Docker, CI/CD, and CS fundamentals.
          </p>
        </div>

        {/* Interactive Explorer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          {/* Category Tabs */}
          <div className="lg:col-span-4 space-y-2.5">
            {SKILL_CATEGORIES.map((category, idx) => (
              <button
                key={category.title}
                onClick={() => setActiveTab(idx)}
                className={`w-full flex items-center justify-between p-4 rounded-2xl border text-left transition-all duration-300 cursor-pointer ${
                  activeTab === idx
                    ? 'bg-gradient-to-r from-primary/15 to-secondary/10 border-primary/50 shadow-lg shadow-primary/5 text-white'
                    : 'bg-zinc-900/30 border-white/5 text-zinc-400 hover:text-white hover:bg-zinc-900/60'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div
                    className={`p-2.5 rounded-xl transition-all ${
                      activeTab === idx ? 'bg-primary text-white shadow-md shadow-primary/20' : 'bg-white/5 text-zinc-400'
                    }`}
                  >
                    <i className={`${category.icon} text-lg`}></i>
                  </div>
                  <div>
                    <h4 className="font-bold text-sm font-display">{category.title}</h4>
                    <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                      {category.skills.length} Skills
                    </span>
                  </div>
                </div>
                <i
                  className={`ri-arrow-right-s-line text-xl transition-transform duration-300 ${
                    activeTab === idx ? 'translate-x-1 text-primary' : 'text-zinc-600'
                  }`}
                ></i>
              </button>
            ))}
          </div>

          {/* Focused Category Panel */}
          <div className="lg:col-span-8">
            <div className="skills-display-container glass-panel p-8 md:p-10 rounded-3xl border border-white/10 shadow-2xl relative min-h-[360px] flex flex-col justify-between">
              <div className="relative z-10 space-y-6">
                <div className="border-b border-white/10 pb-5">
                  <span className="text-[10px] font-mono text-primary font-bold uppercase tracking-widest block mb-1">
                    CATEGORY 0{activeTab + 1} / 0{SKILL_CATEGORIES.length}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-black font-display text-white">
                    {SKILL_CATEGORIES[activeTab].title}
                  </h3>
                  <p className="text-zinc-400 text-xs md:text-sm mt-2 font-sans leading-relaxed">
                    {SKILL_CATEGORIES[activeTab].desc}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  {SKILL_CATEGORIES[activeTab].skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2.5 rounded-xl bg-zinc-900/70 border border-white/10 hover:border-primary/50 hover:bg-primary/10 text-zinc-100 text-xs md:text-sm font-medium transition-all flex items-center gap-2"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-primary"></span>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="relative z-10 border-t border-white/5 pt-5 mt-8 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-zinc-500">
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  Verified Against Resume · Production Ready
                </span>
                <span>MERN · TypeScript · Docker · CI/CD</span>
              </div>
            </div>
          </div>
        </div>

        {/* Full Scannable Matrix for Recruiters */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILL_CATEGORIES.map((category) => (
            <div
              key={`matrix-${category.title}`}
              className="glass-panel p-6 rounded-2xl border border-white/5 hover:border-white/15 transition-colors"
            >
              <div className="flex items-center gap-2.5 mb-3">
                <i className={`${category.icon} text-primary text-base`}></i>
                <h4 className="font-bold text-sm text-white font-display tracking-wide">
                  {category.title}
                </h4>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                {category.skills.join(' · ')}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Page4;
