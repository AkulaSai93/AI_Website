import Reveal from "./Reveal";
import Eyebrow from "@/components/Eyebrow";
import SplitText from "./SplitText";

/* ---------------- Card shell ---------------- */

function Glow({ at = "50% 40%" }: { at?: string }) {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0"
      style={{ background: `radial-gradient(55% 60% at ${at}, rgba(77,93,255,0.16), transparent 70%)` }}
    />
  );
}

const cardBase =
  "group relative h-full overflow-hidden rounded-[4px] border border-line bg-ink-2 transition-colors duration-500 hover:border-white/20";

/* ---------------- Animated visuals ---------------- */

// Bars keep growing in a loop, the last three highlighted
function GrowthVisual() {
  const bars = [30, 38, 34, 46, 42, 54, 50, 62, 58, 72, 80, 92];
  return (
    <div className="mx-auto flex h-32 w-[78%] items-end gap-[6px]">
      {bars.map((b, i) => (
        <span
          key={i}
          className={`animate-bar-grow flex-1 ${i >= bars.length - 3 ? "bg-ember" : "bg-white/20"}`}
          style={{ height: `${b}%`, animationDelay: `${i * 70}ms` }}
        />
      ))}
    </div>
  );
}

// Notifications tick upward one after another
function AutomationVisual() {
  const items = [
    { t: "Follow-up sent to 48 leads", s: "CRM" },
    { t: "12 quizzes graded", s: "LMS" },
    { t: "Weekly report shared", s: "Insights" },
  ];
  const list = [...items, items[0]];
  return (
    <div className="relative mx-auto h-[64px] w-[82%] overflow-hidden">
      <div className="animate-ticker">
        {list.map((it, i) => (
          <div key={i} className="flex h-[64px] items-center gap-3 rounded-[4px] border border-white/10 bg-ink px-3">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[2px] bg-ember text-white">
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                <path d="M13 2 4 14h7l-1 8 9-12h-7z" />
              </svg>
            </span>
            <div className="min-w-0">
              <p className="truncate text-[13px] text-white">{it.t}</p>
              <p className="font-mono text-[9px] uppercase tracking-wider text-white/35">{it.s} · automated</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Line draws itself, then the ROI label pops in
function InsightVisual() {
  return (
    <div className="relative">
      <svg viewBox="0 0 300 150" className="h-full w-full" fill="none" aria-hidden>
        {[30, 70, 110].map((y) => (
          <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="white" strokeOpacity="0.05" />
        ))}
        <path
          d="M0 140 C 50 138, 70 120, 110 118 S 160 110, 190 80 S 230 30, 296 12"
          pathLength={1}
          stroke="#4d5dff"
          strokeWidth="2.5"
          className="animate-line-draw"
        />
        <g className="animate-pop-in">
          <circle cx="296" cy="12" r="5" fill="#a5b0ff" />
        </g>
      </svg>
      <span className="animate-pop-in absolute right-2 top-8 rounded-[2px] border border-white/15 bg-ink px-2 py-1 text-[11px] text-white">
        +62% ROI
      </span>
    </div>
  );
}

// Tiles light up in turn
function IntegrationsVisual() {
  const apps = ["WA", "GM", "ZM", "PAY", "SH", "API"];
  return (
    <div className="grid grid-cols-3 gap-2">
      {apps.map((a, i) => (
        <span
          key={a}
          className="animate-tile-cycle grid h-14 w-14 place-items-center rounded-[4px] border font-mono text-[11px]"
          style={{ animationDelay: `${i * 1}s` }}
        >
          {a}
        </span>
      ))}
    </div>
  );
}

// Languages light up in turn
function LanguagesVisual() {
  const langs = ["English", "हिन्दी", "తెలుగు", "தமிழ்", "ಕನ್ನಡ", "मराठी"];
  return (
    <div className="flex max-w-[230px] flex-wrap justify-center gap-1.5">
      {langs.map((l, i) => (
        <span
          key={l}
          className="animate-tile-cycle rounded-[2px] border px-2.5 py-1 text-[12px]"
          style={{ animationDelay: `${i * 1}s` }}
        >
          {l}
        </span>
      ))}
    </div>
  );
}

/* ---------------- Content ---------------- */

const topCards = [
  { title: "Grow revenue faster", body: "Every lead captured and followed up.", Visual: GrowthVisual, glow: "50% 60%" },
  { title: "Save hours every week", body: "Routine work runs on autopilot.", Visual: AutomationVisual, glow: "50% 50%" },
  { title: "Decide with real data", body: "Live dashboards across every team.", Visual: InsightVisual, glow: "70% 40%" },
];

const wideCards = [
  { title: "Works with your stack", body: "Connect the tools you already use.", Visual: IntegrationsVisual },
  { title: "Speaks every language", body: "AI agents that talk like your customers.", Visual: LanguagesVisual },
];

/* ---------------- Section ---------------- */

export default function Benefits() {
  return (
    <section id="benefits" className="relative bg-ink px-5 pb-12 pt-12 text-white md:px-10 md:pb-16 md:pt-16">
      <div className="mx-auto max-w-[1200px]">
        <Reveal className="flex flex-col items-center text-center">
          <Eyebrow index="03">The Benefits</Eyebrow>
          <SplitText className="mt-5 font-display text-[clamp(2rem,4vw,3.4rem)] font-light leading-[1.05] tracking-[-0.045em]" parts={[["What you get with Nova."]]} />
        </Reveal>

        {/* Row 1: three cards, visual on top */}
        <div className="mt-10 grid gap-4 md:mt-14 md:grid-cols-3">
          {topCards.map((c, i) => (
            <Reveal key={c.title} delay={i * 100} className="min-w-0">
              <article className={cardBase}>
                <div data-land={i} className="relative flex h-[200px] items-center justify-center overflow-hidden px-4">
                  <Glow at={c.glow} />
                  <div className="relative w-full">
                    <c.Visual />
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <h3 className="font-display text-[20px] font-light tracking-[-0.03em]">{c.title}</h3>
                  <p className="mt-1.5 text-[14px] text-white/45">{c.body}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Row 2: two wide cards, text left / visual right */}
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {wideCards.map((c, i) => (
            <Reveal key={c.title} delay={i * 100} className="min-w-0">
              <article className={`${cardBase} grid items-center gap-6 p-6 sm:grid-cols-[1fr_auto] sm:p-8`}>
                <Glow at="80% 50%" />
                <div className="relative">
                  <h3 className="font-display text-[20px] font-light tracking-[-0.03em]">{c.title}</h3>
                  <p className="mt-1.5 text-[14px] text-white/45">{c.body}</p>
                </div>
                <div data-land={3 + i} className="relative justify-self-center sm:justify-self-end">
                  <c.Visual />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
