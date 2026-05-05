"use client";

import { useEffect, useRef } from "react";
import { Mail, Linkedin, ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const links = [
  { icon: Mail,     label: "Email",    value: "rosemaryaya22@gmail.com",      href: "mailto:rosemaryaya22@gmail.com",                                   external: false },
  { icon: Linkedin, label: "LinkedIn", value: "Aya Rosemary Dooshima",        href: "https://www.linkedin.com/in/rosemary-dooshima-b39760214/",          external: true  },
];

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".ct-i", {
        scrollTrigger: { trigger: sectionRef.current, start: "top 90%", once: true },
        opacity: 0, y: 24, duration: 0.6, stagger: 0.12, ease: "power3.out", clearProps: "all",
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" ref={sectionRef} className="py-24 bg-white dark:bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left */}
          <div className="ct-i">
            <span className="label">Get In Touch</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-zinc-900 dark:text-white tracking-tight leading-tight mb-5">
              Let&apos;s work<br />
              <span className="text-teal-600 dark:text-teal-400">together</span>
            </h2>
            <p className="text-[15px] text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-md mb-8">
              Whether you need a reliable virtual assistant, a dedicated customer support
              specialist, or someone to manage your online community — I&apos;m ready to help.
            </p>
            <div className="inline-flex flex-col gap-2 bg-zinc-50 dark:bg-zinc-900 rounded-2xl p-5 border border-zinc-100 dark:border-zinc-800">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse flex-shrink-0" />
                <span className="text-sm font-semibold text-zinc-900 dark:text-white">Open to New Opportunities</span>
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 pl-5">Full-Time · Contract · Freelance · Remote</p>
            </div>
          </div>

          {/* Right */}
          <div className="space-y-4">
            {links.map((item) => {
              const Icon = item.icon;
              return (
                <a key={item.label} href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className="ct-i flex items-center gap-5 p-5 bg-zinc-50 dark:bg-zinc-900 rounded-2xl border border-zinc-100 dark:border-zinc-800 hover:border-teal-200 dark:hover:border-teal-800 hover:shadow-md transition-all group">
                  <div className="w-11 h-11 rounded-xl bg-teal-50 dark:bg-teal-900/20 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-teal-600 dark:text-teal-400" strokeWidth={1.75} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest mb-0.5">{item.label}</p>
                    <p className="text-sm font-semibold text-zinc-900 dark:text-white truncate">{item.value}</p>
                  </div>
                  <ArrowRight size={16} className="text-zinc-300 dark:text-zinc-600 group-hover:text-teal-500 group-hover:translate-x-1 transition-all flex-shrink-0" />
                </a>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
