import Logo from "./Logo";

// Footer: giant faded wordmark, glowing link panels, bright bottom bar.
const groups = [
  {
    label: ["Our", "Products"],
    cols: [
      [
        { t: "Learning Management", h: "#products" },
        { t: "Content Management", h: "#products" },
        { t: "Customer Relationships", h: "#products" },
      ],
      [
        { t: "AI Calling Agent", h: "#products" },
        { t: "Integrations", h: "#benefits" },
        { t: "Pricing", h: "#pricing" },
      ],
    ],
  },
  {
    label: ["Company &", "Help"],
    cols: [
      [
        { t: "About Nova", h: "#about" },
        { t: "Careers", h: "#careers" },
        { t: "Contact", h: "#enquire" },
      ],
      [
        { t: "FAQs", h: "#faqs" },
        { t: "Privacy Policy", h: "#privacy" },
        { t: "Terms of Service", h: "#terms" },
      ],
    ],
  },
];

const socials = ["LinkedIn", "Instagram", "YouTube", "X"];

export default function Footer() {
  return (
    <footer className="relative isolate -mt-[2vw] overflow-hidden text-white">
      {/* Giant wordmark, lit from below by the glow rising off the panel */}
      <div className="relative -mb-[9vw] md:-mb-[8vw]">
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-[2vw] left-1/2 -z-10 h-[24vw] w-[85%] -translate-x-1/2 rounded-[50%] blur-[70px]"
          style={{ background: "radial-gradient(closest-side, rgba(77,93,255,0.95), rgba(77,93,255,0.35) 60%, transparent)" }}
        />
        <p
          aria-hidden
          className="pointer-events-none select-none whitespace-nowrap text-center font-display text-[44vw] font-semibold leading-[0.78] tracking-[-0.075em] text-transparent md:text-[40vw]"
          style={{
            backgroundImage:
              "linear-gradient(180deg, rgba(255,255,255,0.06) 10%, rgba(140,155,255,0.28) 50%, rgba(95,110,255,0.85) 85%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
          }}
        >
          nova
        </p>
      </div>

      <div className="relative z-10 px-3 pb-3 md:px-5 md:pb-5">

        {/* Outer glass frame */}
        <div
          className="relative overflow-hidden rounded-[14px] border border-white/15 border-t-white/40 p-2 shadow-[0_-20px_60px_-20px_rgba(77,93,255,0.9)] md:p-3"
          style={{
            background:
              "radial-gradient(45% 35% at 50% 0%, rgba(190,198,255,0.55), transparent 80%), radial-gradient(70% 90% at 50% 100%, rgba(77,93,255,0.7), rgba(77,93,255,0.16) 55%, rgba(255,255,255,0.03) 80%), #0b0b10",
          }}
        >
          <div data-stagger className="space-y-2 md:space-y-3">
            {groups.map((g) => (
              <div
                key={g.label.join(" ")}
                className="grid gap-8 rounded-[10px] border border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.08),rgba(255,255,255,0.02)_45%,rgba(77,93,255,0.18))] px-6 py-8 backdrop-blur-sm md:grid-cols-[1.2fr_1fr_1fr] md:px-12 md:py-10"
              >
                <p className="font-display text-[clamp(1.75rem,3vw,2.6rem)] font-semibold uppercase leading-[0.95] tracking-[-0.02em]">
                  {g.label[0]}
                  <br />
                  <span className="text-white/45">{g.label[1]}</span>
                </p>
                {g.cols.map((col, i) => (
                  <ul key={i} className="space-y-2.5">
                    {col.map((l) => (
                      <li key={l.t}>
                        <a
                          href={l.h}
                          className="group inline-flex items-center gap-2 text-[15px] text-white/70 transition-colors hover:text-white"
                        >
                          {l.t}
                          <span className="-translate-x-1 text-ember opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
                            →
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            ))}
          </div>

          {/* Bottom bar */}
          <div
            className="mt-2 flex flex-col items-center gap-5 rounded-[10px] px-6 py-6 text-ink md:mt-3 md:flex-row md:justify-between md:px-12"
            style={{ background: "linear-gradient(100deg, #e9ecff 0%, #c9d0ff 45%, #a5b0ff 100%)" }}
          >
            <div className="[&_span]:!text-ink [&_svg_circle:first-child]:stroke-ink/40 [&_svg_circle:last-child]:fill-ink">
              <Logo />
            </div>
            <p className="text-[13px] text-ink/70">© Nova 2026. All rights reserved.</p>
            <div className="flex gap-2">
              {socials.map((s) => (
                <a
                  key={s}
                  href="#"
                  className="rounded-[4px] border border-ink/15 bg-white/40 px-3 py-1.5 text-[12px] font-medium text-ink/80 transition-colors hover:bg-ink hover:text-white"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
