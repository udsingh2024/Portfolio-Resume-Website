import React from 'react';
import { PERSONAL } from '../data/portfolioData';

const TiltText = ({ tiltRef }) => {
  return (
    <div id="tiltDiv" ref={tiltRef} className="mt-16 md:mt-24 max-w-4xl select-none">
      <div className="flex items-center gap-3 mb-4">
        <span className="h-[2px] w-8 bg-gradient-to-r from-primary to-secondary"></span>
        <h3 className="text-xs md:text-sm tracking-widest text-zinc-300 font-semibold uppercase">
          {PERSONAL.role}
        </h3>
      </div>

      <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl uppercase font-black leading-[1.02] text-white font-sans tracking-tight">
        UDAY{' '}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent">
          SINGH
        </span>
      </h1>

      <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-zinc-200 font-sans leading-tight font-bold tracking-tight mt-3">
        Full Stack (MERN) & TypeScript Engineer
      </h2>

      <p className="mt-5 max-w-2xl text-sm md:text-base text-zinc-300/90 leading-relaxed font-sans">
        Final-year B.Tech CSE student (2027) with <span className="text-white font-semibold">two live deployed products</span>,
        real-time systems, Razorpay payments, automated testing, Docker & CI/CD.
        Seeking Software Engineer & Full Stack roles.
      </p>
    </div>
  );
};

export default TiltText;
