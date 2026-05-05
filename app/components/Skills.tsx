"use client";

import { useEffect, useRef } from "react";
import { Headphones, LayoutDashboard, Sparkles, Zap } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const cats = [
  {
    title: "Customer Support", sub: "& Communication", icon: Headphones,
    bar: "bg-teal-500", ic: "bg-teal-50 dark:bg-teal-900/20 text-teal-600 dark:text-teal-400",
    chip: "bg-teal-50 dark:bg-teal-900/15 text-teal-700 dark:text-teal-300 border border-teal-100 dark:border-teal-900",
    skills: ["Zendesk", "Freshdesk", "Intercom", "Live Chat", "Slack", "Zoom", "Google Meet", "Conflict Resolution"],
  },
  {
    title: "Virtual Assistance", sub: "& Productivity", icon: LayoutDashboard,
    bar: "bg-violet-500", ic: "bg-violet-50 dark:bg-violet-900/20 text-violet-600 dark:text-violet-400",
    chip: "bg-violet-50 dark:bg-violet-900/15 text-violet-700 dark:text-violet-300 border border-violet-100 dark:border-violet-900",
    skills: ["Google Workspace", "Microsoft Office", "Trello", "Asana", "Notion", "Email Management", "Calendar Scheduling"],
  },
  {
    title: "Social Media", sub: "& Content Creation", icon: Sparkles,
    bar: "bg-pink-500", ic: "bg-pink-50 dark:bg-pink-900/20 text-pink-600 dark:text-pink-400",
    chip: "bg-pink-50 dark:bg-pink-900/15 text-pink-700 dark:text-pink-300 border border-pink-100 dark:border-pink-900",
    skills: ["Canva", "CapCut", "Meta Business Suite", "Hootsuite", "Buffer", "Content Strategy", "Community Mgmt"],
  },
  {
    title: "General Digital", sub: "& Analytics", icon: Zap,
    bar: "bg-amber-500", ic: "bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400",
    chip: "bg-amber-50 dark:bg-amber-900/15 text-amber-700 dark:text-amber-300 border border-amber-100 dark:border-amber-900",
    skills: ["Data Entry", "Record Keeping", "Online Research", "CRM Systems", "Lead Generation", "Customer Retention"],
  },
];

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".sk-c", {
        scrollTrigger: { trigger: sectionRef.current, start: "top 90%", once: true },
        opacity: 0, y: 24, duration: 0.6, stagger: 0.1, ease: "power3.out", clearProps: "all",
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="py-24 bg-zinc-50 dark:bg-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="mb-12">
          <span className="label">Toolkit</span>
          <h2 className="text-3xl md:text-4xl font-black text-zinc-900 dark:text-white tracking-tight">
            Skills &amp; <span className="text-teal-600 dark:text-teal-400">Tools</span>
          </h2>
          <p className="mt-3 text-[15px] text-zinc-500 dark:text-zinc-400">
            Proficient across a broad range of professional platforms and tools.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {cats.map((cat) => {
            const Icon = cat.icon;
            return (
              <div key={cat.title} className="sk-c bg-white dark:bg-zinc-950 rounded-2xl border border-zinc-100 dark:border-zinc-800 overflow-hidden hover:shadow-md transition-shadow">
                <div className={`h-1 ${cat.bar}`} />
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-5">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${cat.ic}`}>
                      <Icon className="w-4 h-4" strokeWidth={2} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-zinc-900 dark:text-white">{cat.title}</p>
                      <p className="text-xs text-zinc-400 dark:text-zinc-500">{cat.sub}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((s) => (
                      <span key={s} className={`px-3 py-1 rounded-full text-xs font-semibold ${cat.chip}`}>{s}</span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
