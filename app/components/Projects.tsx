"use client";
import { certifications, projects } from "../../data/data";

export default function Projects() {
  return (
    <section id="projects" className="bg-[#0a0a0f] py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <p className="text-violet-400 text-xs font-semibold tracking-[0.3em] uppercase mb-3">
          Work
        </p>
        <h2 className="text-4xl md:text-5xl font-black text-white mb-16 leading-tight">
          Projects & Certifications
        </h2>

        {/* Featured projects */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {projects
            .filter((p) => p.featured)
            .map((project) => (
              <div
                key={project.id}
                className="relative p-6 rounded-2xl bg-gradient-to-br from-slate-800/60 to-slate-900/60 border border-slate-700/50 hover:border-violet-500/40 transition-all group overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-violet-600/5 to-cyan-600/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-violet-500/10 text-violet-400 border border-violet-500/20 font-medium">
                      Featured
                    </span>
                    <div className="flex gap-3">
                      <a href={project.github} className="text-slate-500 hover:text-white text-xs transition-colors">
                        GitHub ↗
                      </a>
                      <a href={project.demo} className="text-slate-500 hover:text-white text-xs transition-colors">
                        Demo ↗
                      </a>
                    </div>
                  </div>
                  <h3 className="text-white font-bold text-xl mb-3">{project.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-5">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2 py-0.5 rounded bg-slate-700 text-slate-400 font-mono"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
        </div>

        {/* Other projects */}
        <div className="grid sm:grid-cols-2 md:grid-cols-2 gap-4 mb-16">
          {projects
            .filter((p) => !p.featured)
            .map((project) => (
              <div
                key={project.id}
                className="p-5 rounded-xl bg-slate-800/30 border border-slate-700/50 hover:border-slate-600 transition-all"
              >
                <h3 className="text-white font-semibold mb-2">{project.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-xs px-2 py-0.5 rounded bg-slate-700/80 text-slate-400 font-mono">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
        </div>

        {/* Certifications */}
        <div>
          <p className="text-xs text-slate-500 uppercase tracking-widest mb-6">
            Certifications
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            {certifications.map((cert) => (
              <div
                key={cert.id}
                className="flex gap-4 p-5 rounded-xl bg-slate-800/30 border border-slate-700/50 hover:border-cyan-500/30 transition-all"
              >
                <div className="text-3xl shrink-0">{cert.icon}</div>
                <div>
                  <h4 className="text-white font-semibold text-sm mb-1">
                    {cert.title}
                  </h4>
                  <p className="text-slate-500 text-xs">{cert.issuer} · {cert.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
