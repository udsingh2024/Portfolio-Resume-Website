import React, { useState } from 'react';
import {
  ACHIEVEMENTS,
  EDUCATION,
  EXPERIENCE,
  PERSONAL,
  PROJECTS,
  RAW_ATS_RESUME,
  SKILL_CATEGORIES,
} from '../data/portfolioData';

const Page7 = () => {
  const [activeTab, setActiveTab] = useState('visual'); // visual | raw
  const [copied, setCopied] = useState(false);

  const handleCopyAts = async () => {
    try {
      await navigator.clipboard.writeText(RAW_ATS_RESUME);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handlePrintPdf = () => {
    setActiveTab('visual');
    setTimeout(() => window.print(), 100);
  };

  return (
    <section
      id="resume"
      className="min-h-screen bg-[#09090b] text-white py-28 px-6 md:px-12 lg:px-24 border-b border-white/5 relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Title & Actions */}
        <div className="no-print flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="flex flex-col">
            <div className="flex items-center gap-3 mb-2">
              <span className="h-[2px] w-8 bg-gradient-to-r from-primary to-secondary"></span>
              <span className="text-xs font-mono uppercase tracking-widest text-primary font-bold">05 / CURRICULUM VITAE</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black font-display tracking-tight text-white">
              MY RESUME
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="p-1 rounded-xl bg-zinc-900 border border-white/10 flex gap-1 text-xs">
              <button
                onClick={() => setActiveTab('visual')}
                className={`px-4 py-2 rounded-lg font-medium cursor-pointer transition-colors ${
                  activeTab === 'visual' ? 'bg-primary text-white font-bold' : 'text-zinc-400 hover:text-white'
                }`}
              >
                Visual Layout
              </button>
              <button
                onClick={() => setActiveTab('raw')}
                className={`px-4 py-2 rounded-lg font-medium cursor-pointer transition-colors ${
                  activeTab === 'raw' ? 'bg-primary text-white font-bold' : 'text-zinc-400 hover:text-white'
                }`}
              >
                ATS Raw Text
              </button>
            </div>

            {activeTab === 'raw' && (
              <button
                onClick={handleCopyAts}
                className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 text-white font-semibold text-xs flex items-center gap-2 cursor-pointer transition-all"
              >
                <i className={copied ? 'ri-check-line text-emerald-400' : 'ri-file-copy-line'}></i>
                {copied ? 'Copied!' : 'Copy ATS Text'}
              </button>
            )}

            <button
              onClick={handlePrintPdf}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-bold text-xs shadow-lg shadow-primary/15 hover:shadow-primary/35 flex items-center gap-2 cursor-pointer active:scale-95 transition-all"
            >
              <i className="ri-printer-line text-sm"></i> Print / Save PDF
            </button>
          </div>
        </div>

        {/* Resume Card */}
        <div
          id="resume-card"
          className="w-full glass-panel rounded-3xl border border-white/10 shadow-2xl overflow-hidden p-7 md:p-12 select-text relative"
        >
          {activeTab === 'visual' ? (
            <div className="space-y-8 text-left font-sans text-sm text-zinc-300">
              {/* Header */}
              <div className="border-b border-white/10 pb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h1 className="text-3xl md:text-4xl font-black tracking-wide font-display text-white">
                    {PERSONAL.fullName}
                  </h1>
                  <p className="text-primary font-mono text-xs md:text-sm tracking-wider uppercase font-bold mt-1">
                    {PERSONAL.role}
                  </p>
                  <p className="text-xs text-emerald-400 font-mono mt-1">
                    {PERSONAL.availability}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs font-mono text-zinc-300">
                  <a href={PERSONAL.phoneHref} className="flex items-center gap-2 hover:text-white">
                    <i className="ri-phone-fill text-primary"></i> {PERSONAL.phone}
                  </a>
                  <a href={PERSONAL.emailHref} className="flex items-center gap-2 hover:text-white">
                    <i className="ri-mail-fill text-primary"></i> {PERSONAL.email}
                  </a>
                  <div className="flex items-center gap-2">
                    <i className="ri-map-pin-2-fill text-primary"></i> {PERSONAL.location}
                  </div>
                  <a href={PERSONAL.linkedinUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white">
                    <i className="ri-linkedin-box-fill text-primary"></i> {PERSONAL.linkedinLabel}
                  </a>
                  <a href={PERSONAL.githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white">
                    <i className="ri-github-fill text-primary"></i> {PERSONAL.githubLabel}
                  </a>
                  <a href={PERSONAL.leetcodeUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white">
                    <i className="ri-code-s-slash-line text-primary"></i> {PERSONAL.leetcodeLabel}
                  </a>
                </div>
              </div>

              {/* Professional Summary */}
              <div>
                <h3 className="text-xs font-mono uppercase tracking-widest text-primary font-bold border-b border-white/10 pb-2 mb-3">
                  PROFESSIONAL SUMMARY
                </h3>
                <p className="text-zinc-300 leading-relaxed text-xs md:text-sm">
                  {PERSONAL.summary}
                </p>
              </div>

              {/* Technical Skills */}
              <div>
                <h3 className="text-xs font-mono uppercase tracking-widest text-primary font-bold border-b border-white/10 pb-2 mb-3">
                  TECHNICAL SKILLS
                </h3>
                <div className="space-y-1.5 text-xs md:text-sm">
                  {SKILL_CATEGORIES.map((cat) => (
                    <p key={cat.title} className="text-zinc-300">
                      <strong className="text-white">{cat.title}:</strong> {cat.skills.join(', ')}
                    </p>
                  ))}
                </div>
              </div>

              {/* Projects */}
              <div>
                <h3 className="text-xs font-mono uppercase tracking-widest text-primary font-bold border-b border-white/10 pb-2 mb-4">
                  PROJECTS
                </h3>
                <div className="space-y-4">
                  {PROJECTS.map((project) => (
                    <div key={project.title} className="space-y-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="font-bold text-white text-xs md:text-sm">
                          {project.title} — <span className="font-normal text-zinc-300">{project.subtitle}</span>
                        </h4>
                        <span className="font-mono text-[10px] md:text-[11px] text-zinc-400">
                          {project.type} · {project.year}
                        </span>
                      </div>
                      <ul className="list-disc list-inside space-y-1 text-xs text-zinc-400">
                        {project.highlights.map((bullet, idx) => (
                          <li key={idx}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Experience */}
              <div>
                <h3 className="text-xs font-mono uppercase tracking-widest text-primary font-bold border-b border-white/10 pb-2 mb-4">
                  EXPERIENCE
                </h3>
                <div className="space-y-4">
                  {EXPERIENCE.map((item) => (
                    <div key={item.role} className="space-y-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="font-bold text-white text-xs md:text-sm">
                          {item.role} · <span className="font-normal text-zinc-300">{item.org}</span>
                        </h4>
                        <span className="font-mono text-[10px] md:text-[11px] text-zinc-400">
                          {item.period} | {item.mode}
                        </span>
                      </div>
                      <ul className="list-disc list-inside space-y-1 text-xs text-zinc-400">
                        {item.bullets.map((bullet, idx) => (
                          <li key={idx}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education */}
              <div>
                <h3 className="text-xs font-mono uppercase tracking-widest text-primary font-bold border-b border-white/10 pb-2 mb-4">
                  EDUCATION
                </h3>
                <div className="space-y-3 text-xs md:text-sm">
                  {EDUCATION.map((edu) => (
                    <div key={edu.degree} className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                      <div>
                        <h4 className="font-bold text-white">{edu.degree}</h4>
                        <p className="text-xs text-zinc-400">{edu.institution}</p>
                        <p className="text-xs font-mono text-zinc-300 mt-0.5">{edu.scores.join(' · ')}</p>
                      </div>
                      <span className="font-mono text-[11px] text-zinc-400 shrink-0">{edu.period}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Achievements & Certifications */}
              <div>
                <h3 className="text-xs font-mono uppercase tracking-widest text-primary font-bold border-b border-white/10 pb-2 mb-3">
                  ACHIEVEMENTS & CERTIFICATIONS
                </h3>
                <ul className="list-disc list-inside space-y-1.5 text-xs text-zinc-300">
                  {ACHIEVEMENTS.map((item) => (
                    <li key={item.title}>
                      <strong className="text-white">{item.title}</strong> ({item.org}): {item.detail}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <pre className="w-full h-full text-left font-mono text-zinc-300 text-xs md:text-sm bg-zinc-950/60 p-6 rounded-2xl border border-white/10 overflow-auto max-h-[720px] leading-relaxed select-text whitespace-pre-wrap">
              {RAW_ATS_RESUME}
            </pre>
          )}
        </div>
      </div>
    </section>
  );
};

export default Page7;
