"use client";
import { education, interests, languages, personalInfo } from "../../data/data";

export default function About() {
  return (
    <section id="about" className="bg-[#0a0a0f] py-28 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        <p className="text-violet-400 text-xs font-semibold tracking-[0.3em] uppercase mb-3">
          About Me
        </p>
        <h2 className="text-4xl md:text-5xl font-black text-white mb-16 leading-tight">
          The story so far
        </h2>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Left — bio + languages/interests */}
          <div>
            <p className="text-slate-400 text-lg leading-relaxed mb-8">
              {personalInfo.objective}
            </p>
            <p className="text-slate-500 leading-relaxed mb-10">
              I am a data enthusiast with a strong foundation in mathematics and
              statistics, currently pursuing my MSc in Applied Data Science at SRM
              University. I love turning messy data into clear, actionable insights
              using Python, SQL, and leading BI tools.
            </p>

            <div className="flex flex-wrap gap-6">
              {/* Languages */}
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-widest mb-3">
                  Languages
                </p>
                <div className="flex flex-wrap gap-2">
                  {languages.map((l) => (
                    <span
                      key={l}
                      className="px-3 py-1 rounded-full bg-slate-800 text-slate-300 text-xs font-medium border border-slate-700"
                    >
                      {l}
                    </span>
                  ))}
                </div>
              </div>

              {/* Interests */}
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-widest mb-3">
                  Interests
                </p>
                <div className="flex flex-wrap gap-2">
                  {interests.map((i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-full bg-violet-500/10 text-violet-300 text-xs font-medium border border-violet-500/20"
                    >
                      {i}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right — education timeline */}
          <div>
            <p className="text-xs text-slate-500 uppercase tracking-widest mb-6">
              Education
            </p>
            <div className="relative pl-6 border-l border-slate-800">
              {education.map((edu, idx) => (
                <div key={edu.id} className="mb-8 last:mb-0 relative">
                  {/* dot */}
                  <div className="absolute -left-[1.65rem] top-1 w-3 h-3 rounded-full border-2 border-violet-500 bg-[#0a0a0f]" />

                  <p className="text-slate-500 text-xs tracking-widest uppercase mb-1">
                    {edu.period}
                  </p>
                  <h3 className="text-white font-bold text-base mb-0.5">
                    {edu.degree}
                  </h3>
                  <p className="text-slate-400 text-sm mb-1">{edu.institution}</p>
                  <span className="inline-block text-xs px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-medium">
                    {edu.score}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}