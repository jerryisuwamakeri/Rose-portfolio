"use client";

import { useEffect, useRef } from "react";
import { TrendingUp, MessageSquare, Headphones, CalendarDays } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    title: "Sales & Digital Marketing Executive",
    company: "Eyelet Technology Limited", location: "Abuja",
    period: "Jan 2025 – Mar 2026",
    icon: TrendingUp,
    color: { ring: "ring-teal-200 dark:ring-teal-800", icon: "bg-teal-50 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400", badge: "bg-teal-50 dark:bg-teal-900/20 text-teal-700 dark:text-teal-300", dot: "bg-teal-500" },
    bullets: [
      "Managed customer inquiries across online and offline channels",
      "Created social media content — graphics, videos, and captions",
      "Supported lead generation and prospect conversion",
      "Handled comments, DMs, and customer follow-ups across platforms",
    ],
  },
  {
    title: "Social Media Manager & Community Support",
    company: "Women Thrive by Design", location: "Remote",
    period: "2024 – 2025",
    icon: MessageSquare,
    color: { ring: "ring-violet-200 dark:ring-violet-800", icon: "bg-violet-50 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400", badge: "bg-violet-50 dark:bg-violet-900/20 text-violet-700 dark:text-violet-300", dot: "bg-violet-500" },
    bullets: [
      "Created and scheduled content across social platforms",
      "Responded to community inquiries, DMs, and comments",
      "Tracked engagement metrics and suggested improvements",
      "Helped grow audience and online engagement significantly",
    ],
  },
  {
    title: "Receptionist / Customer Support Officer",
    company: "Churchill Hotel and Apartment", location: "Abuja",
    period: "Jul 2022 – Dec 2024",
    icon: Headphones,
    color: { ring: "ring-sky-200 dark:ring-sky-800", icon: "bg-sky-50 dark:bg-sky-900/30 text-sky-600 dark:text-sky-400", badge: "bg-sky-50 dark:bg-sky-900/20 text-sky-700 dark:text-sky-300", dot: "bg-sky-500" },
    bullets: [
      "First point of contact for guests in person, by phone, and email",
      "Managed bookings, inquiries, and customer requests efficiently",
      "Resolved complaints and maintained high satisfaction scores",
      "Handled administrative tasks including record-keeping and coordination",
    ],
  },
  {
    title: "Administrative Assistant",
    company: "Gongola Group of Companies Nig. Ltd", location: "Abuja",
    period: "Jan 2020 – Nov 2022",
    icon: CalendarDays,
    color: { ring: "ring-emerald-200 dark:ring-emerald-800", icon: "bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400", badge: "bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300", dot: "bg-emerald-500" },
    bullets: [
      "Managed executive emails, scheduling, and calendar coordination",
      "Prepared documents, reports, and business correspondence",
      "Maintained digital filing systems and organised records",
      "Provided on-site and remote virtual assistance to senior staff",
    ],
  },
  {
    title: "Customer Support Representative",
    company: "PalmCredit", location: "Lagos",
    period: "Apr 2017 – Dec 2019",
    icon: Headphones,
    color: { ring: "ring-amber-200 dark:ring-amber-800", icon: "bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400", badge: "bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-300", dot: "bg-amber-500" },
    bullets: [
      "Handled inbound and outbound customer support calls",
      "Resolved inquiries and account-related issues promptly",
      "Maintained detailed logs of all customer interactions",
      "Achieved high satisfaction scores through empathetic communication",
    ],
  },
];

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".exp-c", {
        scrollTrigger: { trigger: sectionRef.current, start: "top 90%", once: true },
        opacity: 0, y: 24, duration: 0.6, stagger: 0.12, ease: "power3.out", clearProps: "all",
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" ref={sectionRef} className="py-24 bg-white dark:bg-zinc-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="mb-12">
          <span className="label">Work History</span>
          <h2 className="text-3xl md:text-4xl font-black text-zinc-900 dark:text-white tracking-tight">
            Professional Experience
          </h2>
          <p className="mt-3 text-[15px] text-zinc-500 dark:text-zinc-400">
            6+ years of progressive experience across fintech, hospitality, and digital marketing.
          </p>
        </div>

        <div className="relative pl-5 md:pl-7">
          {/* Connector line */}
          <div className="absolute left-0 top-3 bottom-3 w-px bg-zinc-100 dark:bg-zinc-800" />

          <div className="space-y-7">
            {experiences.map((exp) => {
              const Icon = exp.icon;
              return (
                <div key={exp.title} className="exp-c relative">
                  {/* Timeline dot */}
                  <div className={`absolute -left-[22px] md:-left-[26px] top-[18px] w-3 h-3 rounded-full border-2 border-white dark:border-zinc-950 ${exp.color.dot}`} />

                  <div className="bg-zinc-50 dark:bg-zinc-900 rounded-2xl border border-zinc-100 dark:border-zinc-800 p-5 md:p-6 hover:shadow-md transition-shadow">
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                      <div className="flex items-start gap-3">
                        <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${exp.color.icon}`}>
                          <Icon className="w-4 h-4" strokeWidth={2} />
                        </div>
                        <div>
                          <p className="text-[11px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">
                            {exp.company} · {exp.location}
                          </p>
                          <h3 className="text-sm md:text-base font-bold text-zinc-900 dark:text-white mt-0.5">{exp.title}</h3>
                        </div>
                      </div>
                      <span className={`text-[11px] font-semibold px-3 py-1.5 rounded-full flex-shrink-0 ${exp.color.badge}`}>
                        {exp.period}
                      </span>
                    </div>
                    <ul className="space-y-1.5 pl-12">
                      {exp.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2 text-[13px] text-zinc-600 dark:text-zinc-400">
                          <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 mt-[5px] ${exp.color.dot}`} />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
