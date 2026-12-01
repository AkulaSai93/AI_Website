import EnquireForm from "./EnquireForm";
import SplitText from "@/components/SplitText";
import { PhoneCard, AgentDeviceCard, DashboardCard, RevenueCard, CertificateCard } from "./HeroCards";

const delay = (s: number) => ({ animationDelay: `${s}s` });

// Placeholder client names (swap for real logos later)
const clients = ["Brightpath", "Northwind", "Lumen Labs", "Orbit", "Kite & Co", "Acme Edu"];

/* Positions a card on large screens and gives it a gentle float */
function Float({
  className,
  d,
  fly,
  caption,
  right = false,
  tilt = 0,
  depth = 1,
  children,
}: {
  className: string;
  d: number;
  fly?: number;
  tilt?: number;
  depth?: number;
  caption?: string;
  right?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={`animate-rise absolute hidden lg:block ${className}`} style={delay(d)}>
      {/* data-fly cards travel into the Benefits section on scroll (see ScrollFlight) */}
      <div data-fly={fly} data-fly-fade={fly === undefined ? "" : undefined} className="origin-top-left will-change-transform">
        <div className="animate-float" style={{ animationDelay: `${d * 2}s` }}>
          {/* tilt eases back to 0 as the card flies (ScrollFlight sets --tilt-k) */}
          <div data-depth={depth} style={{ rotate: `calc(${tilt}deg * var(--tilt-k, 1))` }}>
            {children}
          </div>
        </div>
      </div>
      {caption && (
        <p data-fly-fade="" className={`mt-2 text-[10px] text-white/35 ${right ? "text-right" : ""}`}>
          {caption}
        </p>
      )}
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative isolate z-20 overflow-x-clip bg-ink text-white">

      {/* soft glow */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[12%] h-[420px] w-[60vw] -translate-x-1/2 rounded-full bg-ember/[0.06] blur-[140px]" />
      </div>

      <div className="relative mx-auto max-w-[1240px] px-5 pt-32 md:px-10 lg:min-h-[830px] lg:pt-32">
        {/* ---------- Centre copy ---------- */}
        <div className="relative flex flex-col items-center text-center">
          <h1 className="sr-only">One platform for every workflow: LMS, CMS, CRM and AI calling agents.</h1>
          <div aria-hidden className="select-none whitespace-nowrap font-display font-light leading-[0.86] tracking-[-0.065em]">
            <SplitText
              as="p"
              mode="chars"
              immediate
              className="text-[11.5vw] text-white/90 lg:text-[clamp(3rem,7.6vw,7.75rem)]"
              parts={[["– one platform –"]]}
            />
            <SplitText
              as="p"
              mode="chars"
              immediate
              className="text-[11.5vw] text-white/[0.16] lg:text-[clamp(3rem,7.6vw,7.75rem)]"
              parts={[["every workflow"]]}
            />
          </div>
          <p className="animate-rise relative z-30 mt-7 max-w-[360px] text-[14px] lg:max-w-none lg:whitespace-nowrap leading-relaxed text-white/50" style={delay(0.3)}>
            LMS, CMS, CRM and AI calling agents, built as one intelligent suite for teams that want to grow faster.
          </p>
          <div className="animate-rise relative z-30 mt-7 flex w-full max-w-[380px] justify-center" style={delay(0.45)}>
            <EnquireForm />
          </div>
        </div>

        {/* ---------- Floating product cards (desktop), scattered ---------- */}
        <Float className="left-0 top-[90px]" d={0.5} fly={1} tilt={-6} depth={1.4} caption="LMS · Mobile">
          <PhoneCard />
        </Float>

        <Float className="right-[1%] top-[250px]" d={0.6} fly={4} tilt={5} depth={1.1} caption="AI Calling Agent" right>
          <AgentDeviceCard />
        </Float>

        <Float className="left-[8%] top-[480px]" d={0.7} fly={2} tilt={3} depth={0.7} caption="CRM · Pipeline">
          <DashboardCard />
        </Float>
        <Float className="left-[40%] top-[540px]" d={0.8} fly={0} tilt={-2} depth={0.5}>
          <RevenueCard />
        </Float>
        <Float className="right-[14%] top-[575px]" d={0.75} fly={3} tilt={-4} depth={0.9} caption="LMS · Certificates" right>
          <CertificateCard />
        </Float>

        {/* ---------- Cards (mobile / tablet) ---------- */}
        <div className="animate-rise mt-14 flex flex-wrap items-start justify-center gap-4 lg:hidden" style={delay(0.6)}>
          <RevenueCard />
          <AgentDeviceCard />
        </div>
      </div>

      {/* ---------- Client strip ---------- */}
      <div className="animate-fade relative mx-auto max-w-[1100px] px-5 pb-12 pt-16 md:px-10 lg:pt-6" style={delay(1)}>
        <p className="text-center text-[13px] text-white/40">Trusted by growing teams</p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-12 gap-y-5">
          {clients.map((c) => (
            <span key={c} className="font-display text-[20px] font-medium tracking-[-0.03em] text-white/25">
              {c}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
