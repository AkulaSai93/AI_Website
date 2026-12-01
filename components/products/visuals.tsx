// Coded product mockups — crisp at any size, themeable, no image assets needed.

function Frame({ title, children, glow = "50% 60%" }: { title: string; children: React.ReactNode; glow?: string }) {
  return (
    <div className="relative overflow-hidden rounded-[4px] border border-line bg-ink-2 p-4 sm:p-8">
      {/* grid + glow backdrop */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-60 [background-image:linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:32px_32px]"
      />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{ background: `radial-gradient(60% 50% at ${glow}, rgba(77,93,255,0.16), transparent 70%)` }}
      />
      {/* app window */}
      <div className="relative rounded-[4px] border border-white/10 bg-ink/90 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)] backdrop-blur">
        <div className="flex items-center gap-3 border-b border-line px-4 py-2.5">
          <span className="flex gap-1.5">
            <span className="h-2 w-2 bg-white/15" />
            <span className="h-2 w-2 bg-white/15" />
            <span className="h-2 w-2 bg-white/15" />
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/40">{title}</span>
        </div>
        <div className="p-4 sm:p-5">{children}</div>
      </div>
    </div>
  );
}

const Label = ({ children }: { children: React.ReactNode }) => (
  <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/35">{children}</p>
);

/* ---------------- LMS ---------------- */
export function LmsVisual() {
  const modules = [
    { t: "Foundations of AI", d: "12 min", done: true },
    { t: "Prompting in practice", d: "18 min", done: true },
    { t: "Building your first agent", d: "24 min", active: true },
    { t: "Deploying to production", d: "16 min" },
  ];
  return (
    <Frame title="nova / lms / course player" glow="30% 40%">
      <div className="grid gap-4 sm:grid-cols-[1.4fr_1fr]">
        <div>
          <div className="relative aspect-video overflow-hidden rounded-[2px] border border-line bg-gradient-to-br from-white/[0.06] to-transparent">
            <div className="absolute inset-0 grid place-items-center">
              <span className="grid h-11 w-11 place-items-center rounded-[2px] bg-white text-ink">
                <svg viewBox="0 0 12 12" className="ml-0.5 h-3 w-3 fill-current">
                  <path d="M2 1.2v9.6L10.4 6z" />
                </svg>
              </span>
            </div>
            <span className="absolute left-3 top-3 bg-ember px-1.5 py-0.5 font-mono text-[9px] uppercase text-white">Live</span>
            <div className="absolute inset-x-3 bottom-3">
              <div className="h-[3px] bg-white/10">
                <div className="h-full w-[46%] bg-ember" />
              </div>
              <div className="mt-1.5 flex justify-between font-mono text-[9px] text-white/40">
                <span>11:02</span>
                <span>24:00</span>
              </div>
            </div>
          </div>
          <p className="mt-3 text-[13px] text-white/85">Module 3 · Building your first agent</p>
        </div>

        <div className="flex min-w-0 flex-col gap-1.5">
          <Label>Course outline</Label>
          {modules.map((m, i) => (
            <div
              key={m.t}
              className={`flex items-center gap-2.5 rounded-[2px] border px-2.5 py-2 ${
                m.active ? "border-ember/50 bg-ember/[0.08]" : "border-line"
              }`}
            >
              <span
                className={`grid h-4 w-4 shrink-0 place-items-center text-[9px] ${
                  m.done ? "bg-white text-ink" : m.active ? "bg-ember text-white" : "border border-white/20 text-white/40"
                }`}
              >
                {m.done ? "✓" : i + 1}
              </span>
              <span className="flex-1 truncate text-[11px] text-white/80">{m.t}</span>
              <span className="font-mono text-[9px] text-white/30">{m.d}</span>
            </div>
          ))}
          <div className="mt-auto pt-2">
            <div className="flex justify-between">
              <Label>Cohort progress</Label>
              <span className="font-mono text-[10px] text-white/70">78%</span>
            </div>
            <div className="mt-1.5 flex gap-[3px]">
              {Array.from({ length: 20 }, (_, i) => (
                <span key={i} className={`h-2 flex-1 ${i < 15 ? "bg-white/70" : "bg-white/10"}`} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ---------------- CMS ---------------- */
export function CmsVisual() {
  const blocks = ["Hero", "Feature grid", "Testimonials", "Pricing", "CTA banner"];
  return (
    <Frame title="nova / cms / page editor" glow="70% 40%">
      <div className="grid grid-cols-[96px_1fr] gap-3 sm:grid-cols-[120px_1fr]">
        <div className="flex min-w-0 flex-col gap-1.5">
          <Label>Blocks</Label>
          {blocks.map((b, i) => (
            <div
              key={b}
              className={`flex items-center gap-2 rounded-[2px] border px-2 py-1.5 text-[10px] ${
                i === 0 ? "border-ember/50 bg-ember/[0.08] text-white" : "border-line text-white/55"
              }`}
            >
              <span className="text-white/25">⋮⋮</span>
              <span className="truncate">{b}</span>
            </div>
          ))}
        </div>

        <div className="min-w-0 rounded-[2px] border border-line bg-white/[0.02]">
          <div className="flex items-center justify-between border-b border-line px-3 py-2">
            <span className="font-mono text-[9px] text-white/35">nova.ai/launch</span>
            <span className="flex items-center gap-1.5">
              <span className="font-mono text-[9px] text-white/35">Draft saved</span>
              <span className="bg-white px-2 py-1 text-[9px] font-medium text-ink">Publish</span>
            </span>
          </div>
          <div className="p-3">
            <div className="relative border border-dashed border-ember/60 p-3">
              <span className="absolute -top-2 left-2 bg-ember px-1 font-mono text-[8px] uppercase text-white">Hero</span>
              <div className="h-2.5 w-3/4 bg-white/80" />
              <div className="mt-1.5 h-2.5 w-1/2 bg-white/80" />
              <div className="mt-3 h-1.5 w-5/6 bg-white/20" />
              <div className="mt-1 h-1.5 w-2/3 bg-white/20" />
              <div className="mt-3 h-4 w-16 bg-white/80" />
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {[0, 1, 2].map((n) => (
                <div key={n} className="border border-line p-2">
                  <div className="h-4 w-4 bg-white/15" />
                  <div className="mt-2 h-1.5 w-full bg-white/20" />
                  <div className="mt-1 h-1.5 w-2/3 bg-white/10" />
                </div>
              ))}
            </div>
            <div className="mt-3 flex items-center gap-2 border border-line bg-white/[0.03] px-2.5 py-2">
              <span className="bg-ember px-1 font-mono text-[8px] text-white">AI</span>
              <span className="truncate text-[10px] text-white/60">Rewrite headline to be more benefit-led…</span>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ---------------- CRM ---------------- */
export function CrmVisual() {
  const cols = [
    { name: "New", count: 48, deals: [{ n: "Acme Academy", v: "₹4.2L", s: 72 }, { n: "Brightpath", v: "₹1.8L", s: 54 }] },
    { name: "Qualified", count: 21, deals: [{ n: "Northwind Edu", v: "₹9.6L", s: 88, hot: true }, { n: "Lumen Labs", v: "₹3.1L", s: 66 }] },
    { name: "Won", count: 12, deals: [{ n: "Orbit Retail", v: "₹12L", s: 96 }] },
  ];
  const bars = [32, 45, 38, 56, 50, 68, 62, 80, 74, 92];
  return (
    <Frame title="nova / crm / pipeline" glow="40% 70%">
      <div className="grid grid-cols-3 gap-2.5">
        {cols.map((c) => (
          <div key={c.name} className="flex min-w-0 flex-col gap-2">
            <div className="flex items-center justify-between">
              <Label>{c.name}</Label>
              <span className="font-mono text-[9px] text-white/40">{c.count}</span>
            </div>
            {c.deals.map((d) => (
              <div
                key={d.n}
                className={`rounded-[2px] border p-2 ${d.hot ? "border-ember/50 bg-ember/[0.08]" : "border-line bg-white/[0.02]"}`}
              >
                <p className="truncate text-[11px] text-white/85">{d.n}</p>
                <p className="mt-0.5 font-mono text-[10px] text-white/45">{d.v}</p>
                <div className="mt-2 flex items-center gap-1.5">
                  <div className="h-[3px] flex-1 bg-white/10">
                    <div className={`h-full ${d.hot ? "bg-ember" : "bg-white/60"}`} style={{ width: `${d.s}%` }} />
                  </div>
                  <span className="font-mono text-[8px] text-white/40">{d.s}</span>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-[1fr_auto] items-end gap-4 border-t border-line pt-4">
        <div>
          <Label>Forecast · this quarter</Label>
          <div className="mt-2 flex h-16 items-end gap-1">
            {bars.map((b, i) => (
              <span
                key={i}
                className={`flex-1 ${i === bars.length - 1 ? "bg-ember" : "bg-white/20"}`}
                style={{ height: `${b}%` }}
              />
            ))}
          </div>
        </div>
        <div className="text-right">
          <p className="font-display text-[28px] font-light leading-none tracking-[-0.04em]">₹1.4Cr</p>
          <p className="mt-1 font-mono text-[9px] text-ember">▲ 32% vs last qtr</p>
        </div>
      </div>
    </Frame>
  );
}

/* ---------------- AI Calling Agent ---------------- */
export function AgentVisual() {
  const wave = [0.3, 0.6, 0.9, 0.5, 0.8, 1, 0.7, 0.4, 0.9, 0.6, 0.35, 0.75, 0.95, 0.55, 0.8, 0.45, 0.7, 0.3, 0.6, 0.85, 0.5, 0.65, 0.4, 0.9];
  return (
    <Frame title="nova / voice / live call" glow="60% 30%">
      <div className="flex items-center justify-between border-b border-line pb-4">
        <div className="flex items-center gap-3">
          <span className="relative grid h-10 w-10 place-items-center bg-ember font-mono text-[10px] text-white">
            AI
            <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full border-2 border-ink bg-emerald-400" />
          </span>
          <div>
            <p className="text-[13px] text-white">Nova Agent · Aria</p>
            <p className="font-mono text-[9px] uppercase tracking-wider text-white/40">Outbound · Admissions follow-up</p>
          </div>
        </div>
        <span className="font-mono text-[11px] text-white/60">02:14</span>
      </div>

      <div className="mt-4 flex h-12 items-center gap-[3px]" aria-hidden>
        {wave.map((w, i) => (
          <span
            key={i}
            className="flex-1 bg-gradient-to-t from-ember to-ember-soft animate-wave"
            style={{ height: `${w * 100}%`, animationDelay: `${(i % 7) * -0.15}s` }}
          />
        ))}
      </div>

      <div className="mt-4 space-y-2">
        <div className="max-w-[85%] border border-line bg-white/[0.03] px-3 py-2">
          <Label>Caller</Label>
          <p className="mt-1 text-[12px] text-white/75">Is there a weekend batch for the data science course?</p>
        </div>
        <div className="ml-auto max-w-[85%] border border-ember/40 bg-ember/[0.08] px-3 py-2">
          <Label>Aria · AI</Label>
          <p className="mt-1 text-[12px] text-white/90">
            Yes, Saturdays at 10 AM, starting the 14th. Shall I reserve a seat and send the details on WhatsApp?
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5 border-t border-line pt-4">
        {["Intent: Enrolment", "Sentiment: Positive", "Demo booked", "Synced to CRM"].map((t, i) => (
          <span
            key={t}
            className={`px-2 py-1 font-mono text-[9px] uppercase tracking-wider ${
              i === 2 ? "bg-ember text-white" : "border border-line text-white/55"
            }`}
          >
            {t}
          </span>
        ))}
      </div>
    </Frame>
  );
}
