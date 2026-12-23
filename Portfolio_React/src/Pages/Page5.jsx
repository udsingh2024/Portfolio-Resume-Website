import React, { useState } from 'react';
import { PROJECTS } from '../data/portfolioData';

const FILTERS = ['All', 'Live Deployed', 'Full Stack', 'Frontend'];

const Page5 = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects = PROJECTS.filter((project) =>
    project.category.includes(activeFilter)
  );

  return (
    <section
      id="projects"
      className="min-h-screen bg-[#09090b] text-white py-28 px-4 sm:px-8 md:px-16 lg:px-24 border-b border-white/5 relative overflow-hidden"
    >
      {/* Background glow orbs */}
      <div className="absolute top-1/3 right-10 h-96 w-96 rounded-full bg-primary/5 blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-10 left-10 h-80 w-80 rounded-full bg-secondary/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Title & Filters */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 text-left">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="h-[2px] w-8 bg-gradient-to-r from-primary to-secondary"></span>
              <span className="text-xs font-mono uppercase tracking-widest text-primary font-bold">03 / SHOWCASE</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black font-display tracking-tight text-white">
              FEATURED PROJECTS
            </h2>
            <p className="text-zinc-400 text-sm mt-3 max-w-xl">
              Production-grade full-stack applications, hackathon builds, and TypeScript frontends from my resume.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-zinc-900/70 border border-white/10 w-fit">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  activeFilter === filter
                    ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/20'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {filteredProjects.map((project) => (
            <article
              key={project.title}
              className={`group rounded-3xl border border-white/10 ${project.borderHover} shadow-2xl overflow-hidden glass-panel p-7 md:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 relative`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${project.accent} opacity-35 group-hover:opacity-55 transition-opacity pointer-events-none`}></div>

              <div className="relative z-10 space-y-5">
                {/* Metadata row */}
                <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">
                      {project.type}
                    </span>
                    <span className="text-zinc-600">•</span>
                    <span className="text-[10px] font-mono text-zinc-400">
                      {project.year}
                    </span>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold tracking-wide shrink-0 ${
                      project.isLive
                        ? 'bg-emerald-500/10 border border-emerald-500/25 text-emerald-400'
                        : 'bg-white/5 border border-white/10 text-zinc-300'
                    }`}
                  >
                    {project.isLive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    )}
                    {project.badge}
                  </span>
                </div>

                {/* Title */}
                <div>
                  <h3 className="text-2xl font-black font-display text-white tracking-tight">
                    {project.title}
                  </h3>
                  <p className="text-xs md:text-sm text-primary font-medium mt-0.5">
                    {project.subtitle}
                  </p>
                </div>

                {/* Engineering Highlights */}
                <ul className="space-y-2.5 text-zinc-300 font-sans text-xs md:text-sm leading-relaxed">
                  {project.highlights.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5">
                      <i className="ri-checkbox-circle-fill text-primary/80 text-sm mt-0.5 shrink-0"></i>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Stack Chips */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-zinc-900/70 text-zinc-300 text-[11px] border border-white/10 font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Footer */}
              <div className="relative z-10 border-t border-white/10 pt-5 mt-6 flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-5">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-xs font-bold text-white hover:text-primary transition-colors"
                  >
                    <i className="ri-github-fill text-lg"></i> Source Code
                  </a>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs font-bold text-emerald-400 hover:text-emerald-300 transition-colors"
                    >
                      Live Site <i className="ri-external-link-line"></i>
                    </a>
                  )}
                </div>
                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                  {project.isLive ? 'DEPLOYED' : 'GITHUB REPO'}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Page5;
