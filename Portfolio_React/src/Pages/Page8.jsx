import React, { useState } from 'react';
import { PERSONAL } from '../data/portfolioData';

const Page8 = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section
      id="contact"
      className="min-h-screen bg-[#09090b] text-white pt-28 pb-12 px-6 md:px-12 lg:px-24 flex flex-col justify-between border-t border-white/5 relative overflow-hidden"
    >
      {/* Background Glow Orb */}
      <div className="absolute bottom-10 left-10 h-80 w-80 rounded-full bg-primary/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-5xl mx-auto w-full relative z-10 my-auto">
        {/* Title */}
        <div className="flex flex-col mb-12 text-left">
          <div className="flex items-center gap-3 mb-2">
            <span className="h-[2px] w-8 bg-gradient-to-r from-primary to-secondary"></span>
            <span className="text-xs font-mono uppercase tracking-widest text-primary font-bold">06 / CONNECTION</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black font-display tracking-tight text-white">
            LET'S WORK TOGETHER
          </h2>
        </div>

        {/* Hiring Info Hub */}
        <div id="contact-hub" className="space-y-8">
          {/* Main pitch card */}
          <div className="glass-panel p-8 md:p-10 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden space-y-6">
            <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-primary via-secondary to-accent"></div>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono font-bold tracking-wide">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
              {PERSONAL.availability.toUpperCase()} · INTERNSHIPS & FULL-TIME
            </div>

            <h3 className="text-xl md:text-2xl font-bold font-display text-white">
              Seeking Software Engineer / Full Stack Developer Roles
            </h3>

            <p className="text-zinc-300 font-sans text-sm md:text-base leading-relaxed">
              I am actively seeking Software Engineer and Full Stack Developer internships and full-time roles starting January 2027. With two live deployed products, automated testing, Docker, CI/CD, and an IBM SkillsBuild virtual internship, I am ready to contribute to production engineering teams.
            </p>

            {/* Direct Recruiter Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={PERSONAL.emailHref}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-bold text-xs md:text-sm tracking-wide shadow-lg shadow-primary/15 hover:shadow-primary/35 active:scale-95 transition-all cursor-pointer flex items-center gap-2"
              >
                <i className="ri-mail-send-line"></i> Email Me ({PERSONAL.email})
              </a>
              <button
                onClick={handleCopyEmail}
                className="px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white font-semibold text-xs md:text-sm tracking-wide border border-white/10 active:scale-95 transition-all cursor-pointer flex items-center gap-2"
              >
                <i className={copiedEmail ? 'ri-check-line text-emerald-400' : 'ri-file-copy-line'}></i>
                {copiedEmail ? 'Email Copied!' : 'Copy Email'}
              </button>
              <button
                onClick={() => document.getElementById('resume')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-200 font-semibold text-xs md:text-sm tracking-wide border border-white/10 active:scale-95 transition-all cursor-pointer flex items-center gap-2"
              >
                <i className="ri-file-text-line"></i> View / Print Resume
              </button>
            </div>
          </div>

          {/* Grid coordinates & social channels */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-panel p-6 rounded-2xl border border-white/5 space-y-4 text-xs md:text-sm text-left">
              <div className="flex items-center gap-3">
                <i className="ri-phone-line text-primary text-lg"></i>
                <div>
                  <span className="text-[9px] font-mono text-zinc-500 uppercase block">TELEPHONE</span>
                  <a href={PERSONAL.phoneHref} className="text-zinc-200 hover:text-white transition-colors">
                    {PERSONAL.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <i className="ri-mail-line text-accent text-lg"></i>
                <div>
                  <span className="text-[9px] font-mono text-zinc-500 uppercase block">EMAIL</span>
                  <a href={PERSONAL.emailHref} className="text-zinc-200 hover:text-white transition-colors">
                    {PERSONAL.email}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <i className="ri-map-pin-line text-secondary text-lg"></i>
                <div>
                  <span className="text-[9px] font-mono text-zinc-500 uppercase block">LOCATION</span>
                  <span className="text-zinc-200">
                    {PERSONAL.location} <span className="text-zinc-400">({PERSONAL.relocateNote})</span>
                  </span>
                </div>
              </div>
            </div>

            <div className="glass-panel p-6 rounded-2xl border border-white/5 flex items-center justify-around gap-4 text-center">
              <a
                href={PERSONAL.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center gap-1.5 cursor-pointer text-zinc-400 hover:text-white transition-colors"
              >
                <div className="h-11 w-11 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-primary/20 group-hover:border-primary/40 transition-all">
                  <i className="ri-linkedin-fill text-lg"></i>
                </div>
                <span className="text-[10px] font-mono tracking-wider">LINKEDIN</span>
              </a>

              <a
                href={PERSONAL.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center gap-1.5 cursor-pointer text-zinc-400 hover:text-white transition-colors"
              >
                <div className="h-11 w-11 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-zinc-700/50 group-hover:border-zinc-500/40 transition-all">
                  <i className="ri-github-fill text-lg"></i>
                </div>
                <span className="text-[10px] font-mono tracking-wider">GITHUB</span>
              </a>

              <a
                href={PERSONAL.leetcodeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center gap-1.5 cursor-pointer text-zinc-400 hover:text-white transition-colors"
              >
                <div className="h-11 w-11 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-amber-600/20 group-hover:border-amber-500/40 transition-all">
                  <i className="ri-terminal-box-fill text-lg"></i>
                </div>
                <span className="text-[10px] font-mono tracking-wider">LEETCODE</span>
              </a>

              <a
                href={PERSONAL.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center gap-1.5 cursor-pointer text-zinc-400 hover:text-white transition-colors"
              >
                <div className="h-11 w-11 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-emerald-600/20 group-hover:border-emerald-500/40 transition-all">
                  <i className="ri-global-line text-lg"></i>
                </div>
                <span className="text-[10px] font-mono tracking-wider">PORTFOLIO</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Footer copyright */}
      <footer className="w-full max-w-5xl mx-auto border-t border-white/5 pt-8 mt-16 flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-[10px] text-zinc-500">
        <div>
          © 2026 {PERSONAL.fullName}. ALL RIGHTS RESERVED.
        </div>
        <div className="flex items-center gap-1.5">
          {PERSONAL.availability.toUpperCase()} <i className="ri-briefcase-fill text-primary ml-1"></i>
        </div>
      </footer>
    </section>
  );
};

export default Page8;
