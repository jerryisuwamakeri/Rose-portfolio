"use client";

import Image from "next/image";
import { ArrowRight, Linkedin, Mail, Briefcase, Users, TicketCheck, FolderOpen } from "lucide-react";

const stats = [
  { icon: Briefcase,   value: "6+",  label: "Years Exp." },
  { icon: Users,       value: "50+", label: "Clients" },
  { icon: TicketCheck, value: "5K+", label: "Tickets" },
  { icon: FolderOpen,  value: "30+", label: "Projects" },
];

export default function Hero() {
  const scrollTo = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center pt-16 bg-white dark:bg-zinc-950"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
        <div className="grid lg:grid-cols-2 gap-12 xl:gap-20 items-center">

          {/* ── Left: photo + stats ── */}
          <div className="flex flex-col items-center lg:items-start gap-6 order-1">

            {/* Photo */}
            <div className="relative">
              {/* Decorative blobs */}
              <div className="absolute -top-4 -left-4 w-40 h-40 rounded-full bg-teal-100 dark:bg-teal-900/25 -z-10" />
              <div className="absolute -bottom-4 -right-4 w-28 h-28 rounded-full bg-teal-50 dark:bg-teal-900/15 -z-10" />

              <div className="w-[260px] h-[310px] sm:w-[300px] sm:h-[360px] lg:w-[340px] lg:h-[408px] rounded-[2rem] overflow-hidden shadow-xl ring-2 ring-zinc-900/5 dark:ring-white/5">
                <Image
                  src="/images/hero.jpg"
                  alt="Aya Rosemary Dooshima"
                  width={340}
                  height={408}
                  className="w-full h-full object-cover object-top"
                  priority
                />
              </div>
            </div>

            {/* Stats row — below the image, never blocking it */}
            <div className="grid grid-cols-4 gap-2 w-full max-w-[340px]">
              {stats.map(({ icon: Icon, value, label }) => (
                <div
                  key={label}
                  className="flex flex-col items-center gap-1 bg-zinc-50 dark:bg-zinc-900 rounded-2xl py-3 px-1 border border-zinc-100 dark:border-zinc-800"
                >
                  <Icon className="w-4 h-4 text-teal-600 dark:text-teal-400" strokeWidth={2} />
                  <span className="text-base font-black text-zinc-900 dark:text-white leading-none">{value}</span>
                  <span className="text-[9px] font-semibold text-zinc-400 dark:text-zinc-500 text-center leading-tight">{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right: text ── */}
          <div className="order-2">
            {/* Available badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-full mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                Available for Remote Work
              </span>
            </div>

            {/* Name */}
            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-black text-zinc-900 dark:text-white leading-[1.06] tracking-tight mb-4">
              Hi, I&apos;m<br />
              <span className="text-teal-600 dark:text-teal-400">Aya Rosemary</span>
              <br />Dooshima
            </h1>

            {/* Role */}
            <p className="text-base font-semibold text-zinc-500 dark:text-zinc-400 mb-4">
              Customer Support &amp; Virtual Assistant Professional
            </p>

            {/* Description */}
            <p className="text-[15px] text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-[440px] mb-8">
              Detail-oriented with 6+ years across fintech, hospitality, and digital
              marketing — known for clear communication, fast turnaround, and genuine
              care for every client and team.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 mb-7">
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); scrollTo("#contact"); }}
                className="inline-flex items-center gap-2 px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white text-sm font-bold rounded-xl transition-colors"
              >
                Get In Touch <ArrowRight size={15} />
              </a>
              <a
                href="#projects"
                onClick={(e) => { e.preventDefault(); scrollTo("#projects"); }}
                className="inline-flex items-center px-6 py-3 border-2 border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:border-teal-400 dark:hover:border-teal-600 hover:text-teal-600 dark:hover:text-teal-400 text-sm font-bold rounded-xl transition-colors"
              >
                View My Work
              </a>
            </div>

            {/* Socials */}
            <div className="flex gap-2">
              <a
                href="https://www.linkedin.com/in/rosemary-dooshima-b39760214/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:text-teal-600 dark:hover:text-teal-400 hover:border-teal-300 dark:hover:border-teal-700 text-sm font-medium transition-colors"
              >
                <Linkedin size={14} strokeWidth={1.75} /> LinkedIn
              </a>
              <a
                href="mailto:rosemaryaya22@gmail.com"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:text-teal-600 dark:hover:text-teal-400 hover:border-teal-300 dark:hover:border-teal-700 text-sm font-medium transition-colors"
              >
                <Mail size={14} strokeWidth={1.75} /> Email
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
