"use client";

import { Mail, Linkedin } from "lucide-react";

const nav = [
  { label: "About", href: "#about" }, { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" }, { label: "Projects", href: "#projects" },
  { label: "Testimonials", href: "#testimonials" }, { label: "Contact", href: "#contact" },
];

const socials = [
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/rosemary-dooshima-b39760214/", external: true },
  { icon: Mail, label: "Email", href: "mailto:rosemaryaya22@gmail.com", external: false },
];

export default function Footer() {
  const scrollTo = (href: string) => document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer className="bg-zinc-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-12 grid sm:grid-cols-3 gap-10">

          {/* Brand */}
          <div>
            <p className="text-lg font-black mb-3">
              Aya Rosemary<span className="text-teal-400">.</span>
            </p>
            <p className="text-sm text-zinc-500 leading-relaxed max-w-[220px]">
              Customer Support &amp; Virtual Assistant Professional dedicated to delivering excellence.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest mb-4">Navigation</p>
            <div className="grid grid-cols-2 gap-y-2 gap-x-4">
              {nav.map((l) => (
                <a key={l.label} href={l.href}
                  onClick={(e) => { e.preventDefault(); scrollTo(l.href); }}
                  className="text-sm text-zinc-500 hover:text-white transition-colors">
                  {l.label}
                </a>
              ))}
            </div>
          </div>

          {/* Connect */}
          <div>
            <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest mb-4">Connect</p>
            <div className="space-y-3">
              {socials.map((s) => {
                const Icon = s.icon;
                return (
                  <a key={s.label} href={s.href}
                    target={s.external ? "_blank" : undefined}
                    rel={s.external ? "noopener noreferrer" : undefined}
                    className="flex items-center gap-2.5 text-sm text-zinc-500 hover:text-teal-400 transition-colors">
                    <Icon size={14} strokeWidth={1.75} />
                    {s.label}
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="border-t border-zinc-900 py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-zinc-700">© {new Date().getFullYear()} Aya Rosemary Dooshima. All rights reserved.</p>
          <p className="text-xs text-zinc-800">Built with Next.js &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
