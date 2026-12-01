"use client";

import { useEffect, useState } from "react";
import Logo from "./Logo";
import { navLinks } from "@/lib/site";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled || open ? "border-b border-line bg-ink/75 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:h-[72px] md:px-10">
        <Logo />

        <ul className="hidden items-center gap-1 rounded-[4px] border border-line bg-white/[0.03] p-1 backdrop-blur-md lg:flex">
          {navLinks.map((l, i) => (
            <li key={l.label}>
              <a
                href={l.href}
                className={`block rounded-[2px] px-4 py-1.5 text-[13px] transition-colors ${
                  i === 0 ? "bg-white/[0.08] text-white" : "text-white/55 hover:text-white"
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 lg:flex">
          <a href="#signin" className="px-4 py-2 text-[13px] text-white/60 transition-colors hover:text-white">
            Sign in
          </a>
          <a
            href="#demo"
            data-magnetic
            className="group relative overflow-hidden rounded-[4px] bg-white px-5 py-2.5 text-[13px] font-medium text-ink"
          >
            <span className="relative z-10">Book a demo</span>
            <span className="absolute inset-0 -translate-x-full bg-ember transition-transform duration-500 ease-out group-hover:translate-x-0" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle menu"
          className="relative grid h-10 w-10 place-items-center rounded-[4px] border border-line lg:hidden"
        >
          <span
            className={`absolute h-px w-4 bg-white transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[3px]"}`}
          />
          <span
            className={`absolute h-px w-4 bg-white transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[3px]"}`}
          />
        </button>
      </nav>

      <div
        className={`grid overflow-hidden transition-[grid-template-rows] duration-500 lg:hidden ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="min-h-0">
          <ul className="flex flex-col px-5 pb-6 pt-2">
            {navLinks.map((l) => (
              <li key={l.label} className="border-b border-line">
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between py-4 font-display text-2xl tracking-tight text-white/85"
                >
                  {l.label}
                  <span className="text-white/30">↗</span>
                </a>
              </li>
            ))}
            <li className="mt-6 flex gap-3">
              <a href="#signin" className="flex-1 rounded-[4px] border border-line py-3 text-center text-sm">
                Sign in
              </a>
              <a href="#demo" className="flex-1 rounded-[4px] bg-white py-3 text-center text-sm font-medium text-ink">
                Book a demo
              </a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
