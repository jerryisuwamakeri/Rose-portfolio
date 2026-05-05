"use client";

import { useEffect, useRef } from "react";
import { GraduationCap, Award, CheckCircle } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: "6+",  label: "Years of Experience",  top: "bg-teal-500",    num: "text-teal-600 dark:text-teal-400" },
  { value: "50+", label: "Happy Clients",         top: "bg-violet-500",  num: "text-violet-600 dark:text-violet-400" },
  { value: "5K+", label: "Tickets Resolved",      top: "bg-emerald-500", num: "text-emerald-600 dark:text-emerald-400" },
  { value: "30+", label: "Projects Delivered",    top: "bg-amber-500",   num: "text-amber-600 dark:text-amber-400" },
];

const highlights = [
  "Multi-channel communication expert",
  "Remote-ready with a dedicated workspace",
  "Proficient in 15+ professional tools",
  "Track record in fintech, hospitality & marketing",
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".a-item", {
        scrollTrigger: { trigger: sectionRef.current, start: "top 85%", once: true },
        opacity: 0, y: 28, duration: 0.6, stagger: 0.1, ease: "power3.out", clearProps: "all",
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-24 bg-zinc-50 dark:bg-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="a-item mb-12">
          <span className="label">About Me</span>
          <h2 className="text-3xl md:text-4xl font-black text-zinc-900 dark:text-white tracking-tight">
            The person behind<br />
            <span className="text-teal-600 dark:text-teal-400">Aya Rosemary Dooshima</span>
          </h2>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map((s) => (
            <div key={s.label} className="a-item bg-white dark:bg-zinc-950 rounded-2xl overflow-hidden border border-zinc-100 dark:border-zinc-800 shadow-sm">
              <div className={`h-1 ${s.top}`} />
              <div className="p-5">
                <p className={`text-3xl font-black ${s.num}`}>{s.value}</p>
                <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mt-1 leading-snug">{s.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Two-column */}
        <div className="grid md:grid-cols-2 gap-5">
          <div className="a-item bg-white dark:bg-zinc-950 rounded-2xl border border-zinc-100 dark:border-zinc-800 shadow-sm p-7">
            <h3 className="text-base font-bold text-zinc-900 dark:text-white mb-4">Who I Am</h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-3">
              I&apos;m a dedicated Customer Support and Virtual Assistant professional with over
              6 years of diverse experience across fintech, hospitality, and digital marketing.
            </p>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6">
              I thrive in remote environments, bringing structure, warmth, and efficiency to every
              team. My goal is to make clients and colleagues feel genuinely heard and supported.
            </p>
            <div className="space-y-2.5">
              {highlights.map((item) => (
                <div key={item} className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-teal-600 dark:text-teal-400 flex-shrink-0 mt-0.5" strokeWidth={2.5} />
                  <span className="text-sm text-zinc-700 dark:text-zinc-300">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="a-item bg-white dark:bg-zinc-950 rounded-2xl border border-zinc-100 dark:border-zinc-800 shadow-sm p-7">
            <h3 className="text-base font-bold text-zinc-900 dark:text-white mb-5">Education &amp; Certifications</h3>
            <div className="space-y-4">
              {[
                { icon: GraduationCap, color: "bg-teal-50 dark:bg-teal-900/20 text-teal-600 dark:text-teal-400", title: "B.Sc. Forestry", sub: "Federal University of Agriculture, Makurdi", date: "February 2021" },
                { icon: Award, color: "bg-violet-50 dark:bg-violet-900/20 text-violet-600 dark:text-violet-400", title: "NYSC Certificate of National Service", sub: "National Youth Service Corps", date: "November 2024" },
              ].map((e) => (
                <div key={e.title} className="flex items-start gap-4 p-4 bg-zinc-50 dark:bg-zinc-900 rounded-xl">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${e.color}`}>
                    <e.icon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-zinc-900 dark:text-white">{e.title}</p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">{e.sub}</p>
                    <p className="text-xs text-zinc-400 dark:text-zinc-600 mt-0.5">{e.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
