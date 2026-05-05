"use client";

import { useState, useEffect } from "react";
import { Menu, X, Sun, Moon, Download } from "lucide-react";
import { useTheme } from "./ThemeProvider";

const navItems = [
  { name: "Home",         href: "#hero" },
  { name: "About",        href: "#about" },
  { name: "Experience",   href: "#experience" },
  { name: "Skills",       href: "#skills" },
  { name: "Projects",     href: "#projects" },
  { name: "Testimonials", href: "#testimonials" },
  { name: "Contact",      href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen]       = useState(false);
  const [active, setActive]   = useState("hero");
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggle }     = useTheme();

  /* ── scroll spy ── */
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      for (const item of navItems) {
        const el = document.getElementById(item.href.slice(1));
        if (el) {
          const { top, bottom } = el.getBoundingClientRect();
          if (top <= 120 && bottom >= 120) { setActive(item.href.slice(1)); break; }
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ── body lock when drawer open ── */
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const scrollTo = (href: string) => {
    setOpen(false);
    setTimeout(() => document.querySelector(href)?.scrollIntoView({ behavior: "smooth" }), 50);
  };

  const downloadResume = () => {
    Object.assign(document.createElement("a"), {
      href: "/resume.pdf",
      download: "Aya_Rosemary_Dooshima_Resume.pdf",
    }).click();
    setOpen(false);
  };

  return (
    <>
      {/* ── Top bar ── */}
      <nav
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 dark:bg-zinc-950/95 backdrop-blur-sm shadow-sm border-b border-zinc-100 dark:border-zinc-800"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">

            {/* Logo */}
            <a
              href="#hero"
              onClick={(e) => { e.preventDefault(); scrollTo("#hero"); }}
              className="text-lg font-black tracking-tight text-zinc-900 dark:text-white"
            >
              Aya<span className="text-teal-600 dark:text-teal-400">.</span>
            </a>

            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => { e.preventDefault(); scrollTo(item.href); }}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    active === item.href.slice(1)
                      ? "text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-900/20"
                      : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800"
                  }`}
                >
                  {item.name}
                </a>
              ))}
            </div>

            {/* Desktop actions */}
            <div className="hidden md:flex items-center gap-2">
              <button
                onClick={toggle}
                aria-label="Toggle theme"
                className="p-2 rounded-lg text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-white transition-colors"
              >
                {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
              </button>
              <button
                onClick={downloadResume}
                className="flex items-center gap-1.5 px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold rounded-lg transition-colors"
              >
                <Download size={14} /> Resume
              </button>
            </div>

            {/* Mobile actions */}
            <div className="flex md:hidden items-center gap-1">
              <button
                onClick={toggle}
                aria-label="Toggle theme"
                className="p-2 rounded-lg text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              >
                {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
              </button>
              <button
                onClick={() => setOpen(true)}
                aria-label="Open menu"
                className="p-2 rounded-lg text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              >
                <Menu size={22} />
              </button>
            </div>

          </div>
        </div>
      </nav>

      {/* ── Mobile drawer (conditionally rendered — most reliable approach) ── */}
      {open && (
        <div className="fixed inset-0 z-[9999] md:hidden flex">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setOpen(false)}
          />

          {/* Panel */}
          <div className="absolute right-0 top-0 bottom-0 w-72 bg-white dark:bg-zinc-950 flex flex-col shadow-2xl border-l border-zinc-100 dark:border-zinc-800">

            {/* Header */}
            <div className="flex items-center justify-between px-5 h-16 border-b border-zinc-100 dark:border-zinc-800 flex-shrink-0">
              <span className="text-sm font-bold text-zinc-900 dark:text-white">Menu</span>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="p-2 rounded-lg text-zinc-500 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Links */}
            <div className="flex-1 overflow-y-auto px-3 py-4 flex flex-col gap-1">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => { e.preventDefault(); scrollTo(item.href); }}
                  className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    active === item.href.slice(1)
                      ? "bg-teal-50 dark:bg-teal-900/20 text-teal-600 dark:text-teal-400"
                      : "text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-900 hover:text-zinc-900 dark:hover:text-white"
                  }`}
                >
                  {item.name}
                </a>
              ))}
            </div>

            {/* Download */}
            <div className="px-5 py-5 border-t border-zinc-100 dark:border-zinc-800 flex-shrink-0">
              <button
                onClick={downloadResume}
                className="w-full flex items-center justify-center gap-2 py-3 bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold rounded-xl transition-colors"
              >
                <Download size={15} /> Download Resume
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
}
