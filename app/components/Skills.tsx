"use client";
import { skills } from "../../data/data";

export default function Skills() {
  return (
    <section id="skills" className="bg-[#0d0d14] py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <p className="text-violet-400 text-xs font-semibold tracking-[0.3em] uppercase mb-3">
          Expertise
        </p>
        <h2 className="text-4xl md:text-5xl font-black text-white mb-16 leading-tight">
          Skills & Tools
        </h2>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Technical skills with progress bars */}
          <div>
            <p className="text-xs text-slate-500 uppercase tracking-widest mb-8">
              Technical Skills
            </p>
            <div className="space-y-5">
              {skills.technical.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-2">
                    <span className="text-slate-300 text-sm font-medium">
                      {skill.name}
                    </span>
                    <span className="text-slate-500 text-xs">{skill.level}%</span>
                  </div>
                  <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-500 transition-all duration-1000"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Soft skills cards */}
          <div>
            <p className="text-xs text-slate-500 uppercase tracking-widest mb-8">
              Soft Skills
            </p>
            <div className="grid grid-cols-2 gap-4">
              {skills.soft.map((s, i) => {
                const icons: Record<string, string> = {
                  Communication: "💬",
                  Multitasking: "⚡",
                  "Critical Thinking": "🧠",
                  "Problem Solving": "🔍",
                };
                return (
                  <div
                    key={s}
                    className="p-5 rounded-2xl bg-slate-800/40 border border-slate-700/50 hover:border-violet-500/30 hover:bg-violet-500/5 transition-all group"
                  >
                    <div className="text-3xl mb-3">{icons[s] ?? "✨"}</div>
                    <p className="text-slate-300 font-semibold text-sm">{s}</p>
                  </div>
                );
              })}
            </div>

            {/* Tool badges */}
            <div className="mt-10">
              <p className="text-xs text-slate-500 uppercase tracking-widest mb-4">
                Tools I Use
              </p>
              <div className="flex flex-wrap gap-2">
                {["Python", "Power BI", "Tableau", "SQL", "R", "Excel"].map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 text-xs font-mono border border-slate-700 hover:border-violet-500/50 hover:text-violet-300 transition-colors"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
