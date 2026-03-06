"use client";
import { personalInfo } from "../../data/data";
import { useState } from "react";

export default function Contact() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Replace with your form submission logic (e.g. Resend, Formspree, EmailJS)
    setSent(true);
  };

  const inputClass =
    "w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-slate-200 text-sm placeholder-slate-500 focus:outline-none focus:border-violet-500 transition-colors";

  return (
    <section id="contact" className="bg-[#0d0d14] py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <p className="text-violet-400 text-xs font-semibold tracking-[0.3em] uppercase mb-3">
          Contact
        </p>
        <h2 className="text-4xl md:text-5xl font-black text-white mb-4 leading-tight">
          Let's work together
        </h2>
        <p className="text-slate-400 mb-16 max-w-xl">
          I'm always open to interesting projects, collaborations, or just a good
          conversation about data. Drop me a message!
        </p>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Left — info cards */}
          <div className="space-y-5">
            {[
              { icon: "✉️", label: "Email", value: personalInfo.email, href: `mailto:${personalInfo.email}` },
              { icon: "📞", label: "Phone", value: personalInfo.phone, href: `tel:${personalInfo.phone}` },
              { icon: "📍", label: "Location", value: personalInfo.location, href: "#" },
              {
                icon: "💼",
                label: "LinkedIn",
                value: "aiswaryar-087147319",
                href: personalInfo.linkedin,
              },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-5 rounded-xl bg-slate-800/30 border border-slate-700/50 hover:border-violet-500/30 hover:bg-violet-500/5 transition-all group"
              >
                <div className="text-2xl shrink-0">{item.icon}</div>
                <div>
                  <p className="text-slate-500 text-xs uppercase tracking-wider mb-0.5">
                    {item.label}
                  </p>
                  <p className="text-slate-200 text-sm font-medium group-hover:text-violet-300 transition-colors">
                    {item.value}
                  </p>
                </div>
              </a>
            ))}
          </div>

          {/* Right — form */}
          <div>
            {sent ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-10 rounded-2xl border border-violet-500/20 bg-violet-500/5">
                <div className="text-5xl mb-4">🎉</div>
                <h3 className="text-white font-bold text-xl mb-2">Message Sent!</h3>
                <p className="text-slate-400 text-sm">
                  Thanks for reaching out. I'll get back to you soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  required
                  className={inputClass}
                  value={formState.name}
                  onChange={handleChange}
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  required
                  className={inputClass}
                  value={formState.email}
                  onChange={handleChange}
                />
                <textarea
                  name="message"
                  placeholder="Your Message"
                  required
                  rows={6}
                  className={inputClass + " resize-none"}
                  value={formState.message}
                  onChange={handleChange}
                />
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-600 text-white font-semibold text-sm tracking-wide hover:opacity-90 transition-opacity shadow-lg shadow-violet-500/20"
                >
                  Send Message →
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
