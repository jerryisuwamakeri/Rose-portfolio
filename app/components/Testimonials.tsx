"use client";

import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { testimonials } from "../data/testimonials";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const avatarColors = [
  "from-teal-500 to-teal-600",
  "from-violet-500 to-violet-600",
  "from-sky-500 to-sky-600",
  "from-rose-500 to-rose-600",
];

export default function Testimonials() {
  const [idx, setIdx]         = useState(0);
  const sectionRef            = useRef<HTMLElement>(null);
  const total                 = testimonials.length;

  const prev = () => setIdx((c) => (c - 1 + total) % total);
  const next = () => setIdx((c) => (c + 1) % total);

  /* Auto-advance */
  useEffect(() => {
    const t = setInterval(next, 6000);
    return () => clearInterval(t);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* Entrance animation */
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".ts-sec", {
        scrollTrigger: { trigger: sectionRef.current, start: "top 90%", once: true },
        opacity: 0, y: 24, duration: 0.6, ease: "power3.out", clearProps: "all",
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const t = testimonials[idx];

  return (
    <section id="testimonials" ref={sectionRef} className="py-24 bg-zinc-50 dark:bg-zinc-900">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="ts-sec mb-10">
          <p className="text-xs font-bold tracking-[0.18em] uppercase text-teal-600 dark:text-teal-400 mb-2">
            Social Proof
          </p>
          <h2 className="text-3xl md:text-4xl font-black text-zinc-900 dark:text-white tracking-tight">
            What clients{" "}
            <span className="text-teal-600 dark:text-teal-400">say</span>
          </h2>
        </div>

        {/* Card */}
        <div className="ts-sec bg-white dark:bg-zinc-950 rounded-2xl border border-zinc-100 dark:border-zinc-800 shadow-sm p-8 md:p-10">

          {/* Decorative quote */}
          <p className="text-7xl font-black leading-none text-teal-100 dark:text-teal-900/50 select-none -mb-2" aria-hidden="true">
            &ldquo;
          </p>

          {/* Stars */}
          <div className="flex gap-0.5 mb-4">
            {Array.from({ length: t.rating }).map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
            ))}
          </div>

          {/* Quote text */}
          <p className="text-zinc-700 dark:text-zinc-300 text-base md:text-lg leading-relaxed mb-8">
            {t.content}
          </p>

          {/* Author */}
          <div className="flex items-center justify-between flex-wrap gap-6">
            <div className="flex items-center gap-3">
              <div
                className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${avatarColors[idx % avatarColors.length]} flex items-center justify-center text-white font-black text-base flex-shrink-0`}
              >
                {t.name.charAt(0)}
              </div>
              <div>
                <p className="text-sm font-bold text-zinc-900 dark:text-white">{t.name}</p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  {t.position} &middot; {t.company}
                </p>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-4">
              {/* Dot indicators */}
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setIdx(i)}
                    aria-label={`Go to testimonial ${i + 1}`}
                    style={{ cursor: "pointer" }}
                    className={`rounded-full transition-all duration-300 ${
                      i === idx
                        ? "w-6 h-2.5 bg-teal-600"
                        : "w-2.5 h-2.5 bg-zinc-200 dark:bg-zinc-700 hover:bg-zinc-300 dark:hover:bg-zinc-600"
                    }`}
                  />
                ))}
              </div>

              {/* Prev / Next */}
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous testimonial"
                  style={{ cursor: "pointer" }}
                  className="p-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-teal-50 dark:hover:bg-teal-900/30 hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next testimonial"
                  style={{ cursor: "pointer" }}
                  className="p-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-teal-50 dark:hover:bg-teal-900/30 hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
