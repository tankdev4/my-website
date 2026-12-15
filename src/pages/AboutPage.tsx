import { ArrowRight, ArrowUpRight } from "lucide-react";
import { FreelanceSection } from "../components/FreelanceSection";
import { ProcessStaircase } from "../components/ProcessStaircase";
import { Reveal } from "../components/Reveal";
import { SiteFooter } from "../components/SiteFooter";
import {
  ABOUT_GALLERY,
  CAPABILITIES,
  DELIVERY_SHIFT,
  EVOLUTION_STEPS,
  LINKEDIN_SERVICES,
  PROFILE,
  TOOLKIT,
} from "../data/profile";
import { routeToHash, type AppRoute } from "../types/route";
import { cn } from "../utils/cn";

interface AboutPageProps {
  onNavigate: (route: AppRoute) => void;
  onOpenContact: () => void;
}

const CARD_TRANSFORMS = [
  "md:-rotate-[5deg] md:translate-y-3 md:z-[1]",
  "md:rotate-[4deg] md:translate-y-8 md:z-[2]",
  "md:-rotate-[2.5deg] md:-translate-y-1 md:z-[4]",
  "md:rotate-[5.5deg] md:translate-y-5 md:z-[3]",
];

export function AboutPage({ onNavigate, onOpenContact }: AboutPageProps) {
  return (
    <div>
      {/* ── Soft Silver-to-White Hero + Tilted 4-Card Cluster + Bio ── */}
      <section
        data-nav-theme="light"
        aria-labelledby="about-heading"
        className="overflow-hidden bg-gradient-to-b from-[#E1E3E5] via-[#F3F4F5] to-white pb-24 pt-32 sm:pb-32 sm:pt-40"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <p className="animate-rise font-mono text-[11.5px] uppercase tracking-[0.14em] text-ink-muted">
            About · {PROFILE.location}
          </p>
          <h1
            id="about-heading"
            className="animate-rise-1 light-headline-grad mt-4 max-w-[14ch] font-display text-[clamp(3rem,7.2vw,6rem)] font-normal leading-[1.02] tracking-[-0.036em]"
          >
            9+ years in
            <br />
            crafting clear UI.
          </h1>
        </div>

        {/* Signature tilted 4-card visual cluster */}
        <div className="animate-rise-2 mx-auto mt-14 max-w-[1380px] px-5 sm:mt-20 sm:px-8 lg:px-14">
          <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-4 md:gap-2 lg:gap-0">
            {ABOUT_GALLERY.map((item, idx) => (
              <figure
                key={item.caption}
                className={cn(
                  "group relative overflow-hidden rounded-[22px] border border-ink/8 bg-gradient-to-b from-white to-[#ECEEEF] p-2 shadow-[0_22px_48px_-20px_rgba(17,23,28,0.22)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:-mx-2 md:hover:z-20 md:hover:-translate-y-4 md:hover:rotate-0 md:hover:scale-[1.03] md:hover:shadow-[0_32px_64px_-18px_rgba(17,23,28,0.32)]",
                  CARD_TRANSFORMS[idx]
                )}
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[15px] bg-[#DCE0E2]">
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading={idx < 2 ? "eager" : "lazy"}
                    className={cn(
                      "h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]",
                      item.position
                    )}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/65 to-transparent"
                  />
                  <figcaption className="absolute bottom-3 left-5 right-5 truncate text-center font-mono text-[10.5px] tracking-[0.04em] text-white/92">
                    {item.caption}
                  </figcaption>
                </div>
              </figure>
            ))}
          </div>
        </div>

        {/* Two-column editorial bio */}
        <div className="mx-auto mt-20 max-w-[1200px] px-5 sm:mt-28 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-6">
              <p className="font-display text-[clamp(1.65rem,2.8vw,2.35rem)] font-normal leading-[1.32] tracking-[-0.025em] text-ink">
                With 9+ years of experience, I design user-centered digital
                products across SaaS platforms, healthcare, web, mobile, and
                design systems.
              </p>
              <p className="mt-6 font-display text-[clamp(1.3rem,2vw,1.7rem)] font-normal leading-[1.4] tracking-[-0.02em] text-ink-soft">
                From discovery and wireframes to polished interfaces and clean
                HTML/CSS, I focus on balancing business goals with real user
                needs.
              </p>

              <blockquote className="mt-10 rounded-[22px] border border-ink/8 bg-cloud p-6 sm:p-7">
                <p className="text-[15.5px] leading-[1.68] text-ink">
                  &ldquo;{PROFILE.quote}&rdquo;
                </p>
                <footer className="mt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                  — Devang Tank · Product Designer
                </footer>
              </blockquote>
            </Reveal>

            <Reveal delayMs={100} className="space-y-6 lg:col-span-6">
              <p className="text-[17px] font-light leading-[1.75] text-ink-soft sm:text-[18.5px]">
                My career started in 2015 in Rajkot crafting website layouts and
                PSD-to-HTML builds, and grew into full-lifecycle UI/UX and
                product design in Vadodara — today serving as a Product Designer
                at Kode Creators Private Limited.
              </p>
              <p className="text-[17px] font-light leading-[1.75] text-ink-soft sm:text-[18.5px]">
                Because I also write responsive HTML5, CSS3, SASS, and Bootstrap
                5, I speak the same language as engineering teams. Handoffs are
                structured, realistic, and built to ship without losing visual
                clarity.
              </p>
              <p className="text-[17px] font-light leading-[1.75] text-ink-soft sm:text-[18.5px]">
                Alongside full-time and freelance work on Upwork and Fiverr, I
                share practical notes on UX clarity, simplicity, and
                human-centered AI with {PROFILE.followersExact} followers on
                LinkedIn.
              </p>

              {/* Earlier -> Now shift */}
              <div className="mt-8 rounded-[22px] border border-line bg-white p-6">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink-muted">
                  How my delivery has evolved
                </p>
                <div className="mt-4 divide-y divide-line">
                  {DELIVERY_SHIFT.map((row) => (
                    <div
                      key={row.earlier}
                      className="flex items-center justify-between gap-3 py-3 text-[14.5px] first:pt-0 last:pb-0"
                    >
                      <span className="text-ink-muted line-through decoration-ink/25">
                        {row.earlier}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-ink/40" />
                      <span className="rounded-full bg-lime/55 px-3 py-0.5 font-semibold text-ink">
                        {row.now}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={routeToHash({ page: "resume" })}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ page: "resume" });
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-lime hover:text-ink"
                >
                  View full resume
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={routeToHash({ page: "work" })}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ page: "work" });
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-ink/18 px-6 py-3 text-[14px] font-medium text-ink transition-colors hover:border-ink hover:bg-cloud"
                >
                  Explore selected work
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Dark Section: Evolution, Capabilities & Toolkit (#11171C) ── */}
      <section className="bg-white px-3 sm:px-6">
        <div
          data-nav-theme="dark"
          className="dark-surface relative mx-auto max-w-[1392px] overflow-hidden rounded-[28px] bg-ink px-6 py-20 text-white sm:rounded-[36px] sm:px-10 sm:py-24 lg:px-16"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 80% 10%, rgba(223,255,73,0.1), transparent 44%)",
            }}
          />

          <div className="relative mx-auto max-w-[1200px]">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-lime">
                Journey &amp; Capabilities
              </p>
              <h2 className="mt-3 max-w-[18ch] font-display text-[clamp(2.2rem,4.5vw,3.5rem)] font-normal leading-[1.05] tracking-[-0.03em] text-white">
                From Photoshop mockups to AI-assisted products.
              </h2>
            </Reveal>

            {/* 4-stage evolution */}
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {EVOLUTION_STEPS.map((ev, idx) => (
                <Reveal key={ev.stage} delayMs={idx * 60}>
                  <div className="h-full rounded-[20px] border border-white/12 bg-white/[0.04] p-5">
                    <span className="font-mono text-[11.5px] text-lime">
                      {ev.stage}.
                    </span>
                    <h3 className="mt-3 font-display text-[19px] font-medium text-white">
                      {ev.label}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-white/60">
                      {ev.tools}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* 3 capability pillars */}
            <div className="mt-14 grid gap-6 border-t border-white/12 pt-14 md:grid-cols-3">
              {CAPABILITIES.map((cap) => (
                <div key={cap.number}>
                  <span className="font-mono text-[11px] text-lime">
                    {cap.number} /
                  </span>
                  <h3 className="mt-2 font-display text-[22px] font-medium text-white">
                    {cap.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-white/68">
                    {cap.lead}
                  </p>
                  <ul className="mt-4 space-y-2 text-[13.5px] text-white/80">
                    {cap.items.map((it) => (
                      <li key={it} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lime" />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Toolkit + LinkedIn Services */}
            <div className="mt-14 border-t border-white/12">
              {TOOLKIT.map((row) => (
                <div
                  key={row.group}
                  className="grid gap-3 border-b border-white/12 py-5 md:grid-cols-12 md:items-center"
                >
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/50 md:col-span-3">
                    {row.group}
                  </h3>
                  <div className="flex flex-wrap gap-2 md:col-span-9">
                    {row.items.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-full border border-white/14 bg-white/[0.05] px-3.5 py-1 text-[12.5px] text-white/88"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
              <div className="grid gap-3 border-b border-white/12 py-5 md:grid-cols-12 md:items-center">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/50 md:col-span-3">
                  Services Offered
                </h3>
                <div className="flex flex-wrap gap-2 md:col-span-9">
                  {LINKEDIN_SERVICES.map((srv) => (
                    <span
                      key={srv}
                      className="rounded-full border border-lime/25 bg-lime/[0.08] px-3.5 py-1 text-[12.5px] text-lime"
                    >
                      {srv}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Process Staircase (Light) ── */}
      <ProcessStaircase />

      {/* ── Freelance: Upwork & Fiverr (Dark Pine) ── */}
      <FreelanceSection onOpenContact={onOpenContact} compact />

      <SiteFooter onNavigate={onNavigate} onOpenContact={onOpenContact} />
    </div>
  );
}
