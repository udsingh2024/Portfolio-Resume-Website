import React from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CORE_STRENGTHS, PERSONAL } from '../data/portfolioData';

const Page3 = () => {
  gsap.registerPlugin(ScrollTrigger);

  useGSAP(() => {
    gsap.from('#about-content > div', {
      opacity: 0,
      y: 40,
      duration: 0.9,
      stagger: 0.15,
      scrollTrigger: {
        trigger: '#about',
        start: 'top 75%',
        toggleActions: 'play none none reverse',
      },
    });
  });

  return (
    <section
      id="about"
      className="min-h-screen bg-[#09090b] text-white py-28 px-6 md:px-12 lg:px-24 flex flex-col justify-center items-center border-b border-white/5 relative overflow-hidden"
    >
      {/* Background Gradient Orbs */}
      <div className="absolute top-1/4 left-10 h-72 w-72 rounded-full bg-primary/10 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 h-80 w-80 rounded-full bg-secondary/10 blur-[130px] pointer-events-none"></div>

      <div className="max-w-7xl w-full relative z-10">
        {/* Section Title */}
        <div className="flex flex-col mb-14">
          <div className="flex items-center gap-3 mb-2">
            <span className="h-[2px] w-8 bg-gradient-to-r from-primary to-secondary"></span>
            <span className="text-xs font-mono uppercase tracking-widest text-primary font-bold">01 / IDENTITY</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black font-display tracking-tight text-white">
            ABOUT ME
          </h2>
        </div>

        {/* Grid Content */}
        <div id="about-content" className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Column 1: Profile Summary & Story */}
          <div className="lg:col-span-7 space-y-6">
            <div className="glass-panel p-8 md:p-10 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-primary to-secondary"></div>

              <h3 className="text-2xl font-bold font-display text-white mb-5">
                Engineering Production-Ready Full-Stack Systems
              </h3>

              <p className="text-zinc-300 font-sans leading-relaxed text-base md:text-lg mb-5">
                I am <strong className="text-white">Uday Singh</strong>, a final-year{' '}
                <strong className="text-white">B.Tech Computer Science Engineering student (graduating 2027)</strong> at
                MIT Moradabad (Dr. APJ Abdul Kalam Technical University). I specialize in building scalable{' '}
                <strong className="text-white">MERN & TypeScript</strong> applications with real-time capabilities,
                secure payment workflows, and automated test pipelines.
              </p>

              <p className="text-zinc-400 font-sans leading-relaxed text-sm md:text-base">
                I have delivered two live, deployed products — <strong className="text-zinc-200">XpertAdviceHub</strong> (a
                multi-role service marketplace with Razorpay escrow and Redis-backed Socket.IO chat) and{' '}
                <strong className="text-zinc-200">ShopSphere</strong> (a React 19 + TypeScript e-commerce platform tested
                with Vitest, Supertest & Playwright, containerized with Docker, and automated via GitHub Actions).
              </p>
            </div>

            {/* Key Info Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="glass-panel p-6 rounded-2xl border border-white/5 shadow-xl">
                <div className="flex items-center gap-3 mb-3 text-secondary">
                  <i className="ri-rocket-line text-2xl"></i>
                  <h4 className="font-bold text-white uppercase tracking-wider text-sm font-display">Target Roles</h4>
                </div>
                <p className="text-xs md:text-sm text-zinc-400 leading-relaxed font-sans">
                  Seeking <strong className="text-zinc-200">Software Engineer</strong> and{' '}
                  <strong className="text-zinc-200">Full Stack Developer</strong> internships and full-time roles.{' '}
                  <span className="text-emerald-400 font-medium">{PERSONAL.availability}.</span>
                </p>
              </div>

              <div className="glass-panel p-6 rounded-2xl border border-white/5 shadow-xl">
                <div className="flex items-center gap-3 mb-3 text-accent">
                  <i className="ri-graduation-cap-line text-2xl"></i>
                  <h4 className="font-bold text-white uppercase tracking-wider text-sm font-display">Academic Trajectory</h4>
                </div>
                <div className="flex flex-col gap-2 font-mono text-xs text-zinc-300">
                  <div className="flex items-center justify-between">
                    <span>1st Year (B.Tech CSE)</span>
                    <span className="text-white font-bold">74.44%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>2nd Year (B.Tech CSE)</span>
                    <span className="text-white font-bold">76.35%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>3rd Year (B.Tech CSE)</span>
                    <span className="text-emerald-400 font-bold">78.41%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Engineering Strengths */}
          <div className="lg:col-span-5">
            <div className="glass-panel p-8 rounded-3xl border border-white/10 shadow-2xl">
              <h3 className="text-xl font-bold font-display text-white mb-6 flex items-center gap-2">
                <i className="ri-medal-line text-primary"></i> CORE STRENGTHS
              </h3>

              <div className="flex flex-col gap-4">
                {CORE_STRENGTHS.map((strength, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 p-4 rounded-xl bg-zinc-900/40 border border-white/5 hover:border-primary/30 transition-all duration-300 hover:translate-x-1 group"
                  >
                    <div className={`p-3 rounded-lg bg-gradient-to-br ${strength.color} text-white group-hover:scale-110 transition-transform`}>
                      <i className={`${strength.icon} text-lg`}></i>
                    </div>
                    <div>
                      <h4 className="font-semibold text-white font-sans text-sm tracking-wide">
                        {strength.name}
                      </h4>
                      <span className="text-xs font-mono text-zinc-400">
                        {strength.desc}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Page3;
