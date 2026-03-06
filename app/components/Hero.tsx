"use client";
import { personalInfo } from "../../data/data";
import { useEffect, useState } from "react";

export default function Hero() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0a0a0f]"
    >
      {/* Radial glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-[#7c3aed]/10 blur-[120px]" />
        <div className="absolute bottom-10 right-10 w-[300px] h-[300px] rounded-full bg-[#06b6d4]/10 blur-[80px]" />
      </div>

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div
        className={`relative z-10 text-center px-6 transition-all duration-1000 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-sm font-medium mb-8 tracking-wide">
          <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
          Open to Opportunities
        </div>

        <h1 className="text-6xl md:text-8xl font-black text-white tracking-tight leading-none mb-4">
          {personalInfo.name.split(" ")[0]}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400">
            {" " + personalInfo.name.split(" ")[1]}
          </span>
        </h1>

        <p className="text-xl md:text-2xl text-slate-400 font-light mb-3 tracking-wide">
          {personalInfo.title}
        </p>
        <p className="text-sm text-slate-500 mb-10 tracking-widest uppercase">
          {personalInfo.subtitle}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#projects"
            className="px-8 py-3 rounded-full bg-gradient-to-r from-violet-600 to-cyan-600 text-white font-semibold text-sm tracking-wide hover:opacity-90 transition-opacity shadow-lg shadow-violet-500/25"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-8 py-3 rounded-full border border-slate-600 text-slate-300 font-semibold text-sm tracking-wide hover:border-slate-400 hover:text-white transition-colors"
          >
            Get in Touch
          </a>
        </div>

        {/* Scroll hint */}
        <div className="mt-20 flex flex-col items-center gap-2 text-slate-600 text-xs tracking-widest uppercase">
          <span>Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-slate-600 to-transparent animate-pulse" />
        </div>
      </div>
    </section>
  );
}