"use client";

import { useState, useEffect, useRef } from "react";
import { BarChart3, Megaphone, Hotel, FileText, CalendarRange, PieChart } from "lucide-react";
import { projects, categories } from "@/app/data/projects";
import type { Project } from "@/app/data/projects";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const projectMeta: { icon: React.ElementType; from: string; to: string }[] = [
  { icon: BarChart3,    from: "#0D9488", to: "#6366F1" },
  { icon: Megaphone,    from: "#8B5CF6", to: "#EC4899" },
  { icon: Hotel,        from: "#0EA5E9", to: "#10B981" },
  { icon: FileText,     from: "#F59E0B", to: "#EF4444" },
  { icon: CalendarRange,from: "#EC4899", to: "#8B5CF6" },
  { icon: PieChart,     from: "#10B981", to: "#0D9488" },
];

export default function Projects() {
  const [filter, setFilter] = useState<string>("All");
  const sectionRef = useRef<HTMLElement>(null);
  const filtered: Project[] = filter === "All"
    ? projects
    : projects.filter((p: Project) => p.category === filter);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".pr-c", {
        scrollTrigger: { trigger: sectionRef.current, start: "top 90%", once: true },
        opacity: 0, y: 24, duration: 0.6, stagger: 0.09, ease: "power3.out", clearProps: "all",
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [filter]);

  return (
    <section id="projects" ref={sectionRef} className="py-24 bg-white dark:bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="mb-12">
          <span className="label">Portfolio</span>
          <h2 className="text-3xl md:text-4xl font-black text-zinc-900 dark:text-white tracking-tight">
            Featured <span className="text-teal-600 dark:text-teal-400">Projects</span>
          </h2>
          <p className="mt-3 text-[15px] text-zinc-500 dark:text-zinc-400">
            Selected work across customer ops, content, and digital growth.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-10">
          {(categories as string[]).map((cat: string) => (
            <button key={cat} onClick={() => setFilter(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                filter === cat
                  ? "bg-teal-600 text-white"
                  : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700"
              }`}>
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((project: Project, i: number) => {
            const meta = projectMeta[i % projectMeta.length];
            const Icon = meta.icon;
            return (
              <div key={project.id}
                className="pr-c bg-zinc-50 dark:bg-zinc-900 rounded-2xl border border-zinc-100 dark:border-zinc-800 overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300">

                {/* Icon header */}
                <div className="h-36 flex items-center justify-center relative"
                  style={{ background: `linear-gradient(135deg, ${meta.from}, ${meta.to})` }}>
                  <Icon className="w-12 h-12 text-white/90" strokeWidth={1.5} />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-white/20 text-white border border-white/30">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-sm font-bold text-zinc-900 dark:text-white mb-2 leading-snug">{project.title}</h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech: string) => (
                      <span key={tech}
                        className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400">
                        {tech}
                      </span>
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
