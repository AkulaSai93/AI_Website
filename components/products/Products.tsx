"use client";

import { useState } from "react";
import Reveal from "@/components/Reveal";
import Eyebrow from "@/components/Eyebrow";
import { LmsVisual, CmsVisual, CrmVisual, AgentVisual } from "./visuals";
import SplitText from "@/components/SplitText";

type Showcase = {
  code: string;
  name: string;
  summary: string;
  body: string;
  Visual: () => React.JSX.Element;
};

const showcase: Showcase[] = [
  {
    code: "LMS",
    name: "Learning Management",
    summary: "Courses, cohorts and certificates.",
    body: "Run live cohorts, recorded courses and assessments from one place. AI builds quizzes, nudges learners who fall behind and grades the busywork, then issues certificates automatically.",
    Visual: LmsVisual,
  },
  {
    code: "CMS",
    name: "Content Management",
    summary: "Build and publish pages in minutes.",
    body: "Build pages with a drag-and-drop editor your team will enjoy. Draft copy with AI, check SEO as you write, preview on every device and go live in seconds.",
    Visual: CmsVisual,
  },
  {
    code: "CRM",
    name: "Customer Relationships",
    summary: "Every lead in one smart pipeline.",
    body: "Every lead from forms, calls and chat lands in one pipeline. AI scores and routes each one to the right person, and forecasts show exactly what will close this month.",
    Visual: CrmVisual,
  },
  {
    code: "AI",
    name: "AI Calling Agent",
    summary: "Voice agents that call, qualify and book.",
    body: "Aria answers enquiries and calls leads back around the clock, in the language they prefer. It qualifies interest, books meetings and logs every conversation to your CRM.",
    Visual: AgentVisual,
  },
];

export default function Products() {
  const [open, setOpen] = useState(0);

  return (
    <section id="products" className="relative bg-ink px-5 pb-12 pt-14 text-white md:px-10 md:pb-16 md:pt-20">
      <div className="mx-auto max-w-[1280px]">
        {/* Section header */}
        <Reveal className="flex flex-col items-center pb-8 text-center md:pb-10">
            <Eyebrow index="04">The Products</Eyebrow>
            <SplitText className="mt-5 font-display text-[clamp(2.2rem,5vw,4.5rem)] font-light leading-[1] tracking-[-0.05em]" parts={[["Every tool you need."]]} />
        </Reveal>

        {/* Accordion */}
        <div>
          {showcase.map((p, i) => {
            const isOpen = open === i;
            const num = String(i + 1).padStart(2, "0");
            return (
              <Reveal key={p.code} delay={i * 80} className="min-w-0">
                <article className={i < showcase.length - 1 ? "border-b border-line" : ""}>
                  {/* Row header */}
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`product-panel-${p.code}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="group grid w-full grid-cols-[1fr_auto] items-start gap-x-6 py-7 text-left md:py-9 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)_auto]"
                  >
                    <span className="flex min-w-0 items-start gap-3 md:gap-4">
                      <span className="mt-1.5 font-mono text-[11px] text-white/35 transition-colors group-hover:text-ember md:mt-2.5">
                        {num}
                      </span>
                      <span
                        className={`font-display text-[clamp(1.6rem,3vw,2.6rem)] font-light leading-[1.05] tracking-[-0.04em] transition-colors duration-300 ${
                          isOpen ? "text-white" : "text-white/60 group-hover:text-white"
                        }`}
                      >
                        {p.name}
                      </span>
                    </span>

                    <span
                      className={`hidden max-w-lg self-center text-[14px] leading-relaxed text-white/45 transition-opacity duration-300 lg:block ${
                        isOpen ? "opacity-0" : "opacity-100"
                      }`}
                    >
                      {p.summary}
                    </span>

                    <span
                      className={`relative mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-[4px] border transition-colors duration-300 md:mt-2 ${
                        isOpen ? "border-ember bg-ember text-white" : "border-white/20 text-white group-hover:border-white/50"
                      }`}
                    >
                      <span className="absolute h-px w-3.5 bg-current" />
                      <span
                        className={`absolute h-3.5 w-px bg-current transition-transform duration-300 ${isOpen ? "scale-y-0" : ""}`}
                      />
                    </span>
                  </button>

                  {/* Panel */}
                  <div
                    id={`product-panel-${p.code}`}
                    className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <div
                        className={`grid grid-cols-1 gap-8 pb-10 transition-all duration-500 md:pb-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14 ${
                          isOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                        }`}
                      >
                        <div className="flex min-w-0 flex-col lg:pl-[52px]">
                          <p className="max-w-md text-[16px] leading-[1.7] text-white/65">{p.body}</p>

                          <a
                            href={`#enquire-${p.code.toLowerCase()}`}
                            data-magnetic
                            className="group/cta mt-8 inline-flex w-fit items-center gap-3 whitespace-nowrap rounded-[4px] bg-white py-2 pl-5 pr-2 text-[14px] font-medium text-ink transition-colors hover:bg-ember hover:text-white lg:mt-auto"
                          >
                            Enquire now
                            <span className="grid h-8 w-8 place-items-center rounded-[2px] bg-ink text-white transition-transform duration-500 group-hover/cta:rotate-[-45deg]">
                              →
                            </span>
                          </a>
                        </div>

                        <div className="min-w-0">
                          <p.Visual />
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
