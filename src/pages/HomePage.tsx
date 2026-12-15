import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { ExpertiseSection } from "../components/ExpertiseSection";
import { FreelanceSection } from "../components/FreelanceSection";
import { HeroWaveCanvas } from "../components/HeroWaveCanvas";
import { LabSection } from "../components/LabSection";
import { FiverrMark, UpworkMark } from "../components/PlatformMarks";
import { ProcessStaircase } from "../components/ProcessStaircase";
import { ProjectCard } from "../components/ProjectCard";
import { Reveal } from "../components/Reveal";
import { ShowreelStage } from "../components/ShowreelStage";
import { SiteFooter } from "../components/SiteFooter";
import { WritingSection } from "../components/WritingSection";
import { PROFILE, PROJECTS } from "../data/profile";
import { routeToHash, type AppRoute } from "../types/route";
import { useIstClock } from "../utils/helpers";

interface HomePageProps {
  onNavigate: (route: AppRoute) => void;
  onOpenContact: () => void;
}

const FEATURED_PROJECTS = PROJECTS.slice(0, 4);

export function HomePage({ onNavigate, onOpenContact }: HomePageProps) {
  const ist = useIstClock();

  return (
    <div>
      {/* ── 01. Framed Dark Monolith Hero ── */}
      <section
        id="top"
        aria-labelledby="hero-heading"
        className="relative bg-gradient-to-b from-[#DFE2E4] via-[#F2F3F4] to-white p-3 pb-6 sm:p-5 sm:pb-8 lg:p-6"
      >
        <div
          data-nav-theme="dark"
          className="dark-surface relative mx-auto max-w-[1440px] overflow-hidden rounded-[26px] bg-obsidian px-4 pb-4 pt-24 text-white shadow-[0_32px_90px_-32px_rgba(0,0,0,0.45)] sm:rounded-[34px] sm:px-6 sm:pb-6 sm:pt-32 lg:pt-36"
        >
          {/* Animated acid-lime wave grid */}
          <HeroWaveCanvas />

          {/* Subtle depth vignettes */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 14% 12%, rgba(223, 255, 73, 0.14), transparent 42%), radial-gradient(circle at 86% 24%, rgba(200, 241, 53, 0.08), transparent 40%), linear-gradient(180deg, rgba(9,11,10,0.2) 0%, rgba(9,11,10,0.55) 70%, rgba(9,11,10,0.92) 100%)",
            }}
          />

          {/* Hero content */}
          <div className="relative z-10 mx-auto max-w-[1200px] px-1 sm:px-2">
            <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-8">
                {/* Availability pill */}
                <div className="animate-rise inline-flex flex-wrap items-center gap-2 rounded-full border border-white/14 bg-white/[0.06] px-3.5 py-1.5 text-[12px] text-white/85 backdrop-blur-md">
                  <span className="animate-status-dot h-2 w-2 rounded-full bg-lime" />
                  <span>Available for full-time, remote &amp; freelance</span>
                  <span aria-hidden="true" className="hidden text-white/30 sm:inline">
                    ·
                  </span>
                  <span className="hidden font-mono text-[11px] text-white/55 sm:inline">
                    {PROFILE.shortLocation}
                  </span>
                </div>

                {/* Display headline */}
                <h1
                  id="hero-heading"
                  className="animate-rise-1 hero-headline-grad mt-6 font-display text-[clamp(3.15rem,7.3vw,6.2rem)] font-normal leading-[0.98] tracking-[-0.038em]"
                >
                  I design
                  <br />
                  clear interfaces.
                </h1>

                {/* Subtext */}
                <p className="animate-rise-2 mt-6 max-w-[54ch] text-[17px] font-light leading-[1.65] text-white/78 sm:text-[20px] sm:leading-[1.62]">
                  I&apos;m <span className="font-medium text-white">Devang Tank</span> —
                  crafting clean, user-friendly SaaS dashboards, healthcare
                  platforms, websites, and scalable design systems, backed by
                  responsive HTML &amp; CSS.
                </p>

                {/* Primary CTA + Upwork & Fiverr quick hire */}
                <div className="animate-rise-3 mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={routeToHash({ page: "work" })}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate({ page: "work" });
                    }}
                    className="group inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3 text-[14px] font-semibold text-ink transition-all duration-200 hover:bg-lime-deep hover:shadow-[0_10px_28px_rgba(223,255,73,0.3)]"
                  >
                    Explore work
                    <ArrowDownRight className="h-4 w-4 stroke-[2.2] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                  </a>

                  <a
                    href={PROFILE.links.upwork}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/16 bg-white/[0.06] px-4 py-2.5 text-[13.5px] font-medium text-white backdrop-blur-sm transition-all duration-200 hover:border-upwork hover:bg-upwork/20"
                  >
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-upwork text-white">
                      <UpworkMark className="h-3 w-3" />
                    </span>
                    Upwork
                    <ArrowUpRight className="h-3.5 w-3.5 text-white/65" />
                  </a>

                  <a
                    href={PROFILE.links.fiverr}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/16 bg-white/[0.06] px-4 py-2.5 text-[13.5px] font-medium text-white backdrop-blur-sm transition-all duration-200 hover:border-fiverr hover:bg-fiverr/20"
                  >
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-fiverr text-white">
                      <FiverrMark className="h-3 w-3" />
                    </span>
                    Fiverr
                    <ArrowUpRight className="h-3.5 w-3.5 text-white/65" />
                  </a>

                  <a
                    href={routeToHash({ page: "resume" })}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate({ page: "resume" });
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-2 text-[13.5px] font-medium text-white/75 underline decoration-white/25 underline-offset-4 transition-colors hover:text-lime hover:decoration-lime"
                  >
                    Resume
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              {/* Right: sleek framed portrait card */}
              <div className="animate-rise-3 hidden lg:col-span-4 lg:flex lg:justify-end">
                <figure className="group relative w-full max-w-[305px]">
                  <div className="relative overflow-hidden rounded-[24px] border border-white/14 bg-[#14171A] p-2 shadow-[0_24px_60px_-16px_rgba(0,0,0,0.8)]">
                    <div className="relative aspect-[4/4.7] overflow-hidden rounded-[18px] bg-black">
                      <img
                        src={PROFILE.portrait}
                        alt={PROFILE.portraitAlt}
                        width={880}
                        height={1100}
                        loading="eager"
                        fetchPriority="high"
                        className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/92 via-black/58 to-transparent"
                      />
                      <figcaption className="absolute inset-x-3.5 bottom-3 flex items-end justify-between gap-2">
                        <div>
                          <p className="font-display text-[15px] font-semibold leading-tight text-white">
                            {PROFILE.name}
                          </p>
                          <p className="mt-0.5 text-[11.5px] text-white/65">
                            Product &amp; UI/UX Designer
                          </p>
                        </div>
                        {ist ? (
                          <span className="rounded-full border border-white/15 bg-black/55 px-2 py-0.5 font-mono text-[10px] text-lime tabular-nums backdrop-blur-sm">
                            {ist} IST
                          </span>
                        ) : null}
                      </figcaption>
                    </div>
                  </div>
                </figure>
              </div>
            </div>

            {/* Stats row */}
            <div className="animate-rise-4 mt-11 grid grid-cols-2 gap-x-5 gap-y-6 border-t border-white/12 pt-7 sm:mt-14 lg:grid-cols-4 lg:gap-x-8 lg:pr-20 xl:gap-x-10 xl:pr-28">
              <div>
                <p className="font-display text-[30px] font-normal leading-none tracking-[-0.02em] text-white sm:text-[36px] xl:text-[38px]">
                  9+{" "}
                  <span className="font-sans text-[14.5px] font-light text-white/55 sm:text-[17px]">
                    years of
                  </span>
                </p>
                <p className="mt-1.5 text-[13.5px] font-light text-white/62 sm:text-[15px]">
                  design experience
                </p>
              </div>
              <div>
                <p className="font-display text-[30px] font-normal leading-none tracking-[-0.02em] text-white sm:text-[36px] xl:text-[38px]">
                  15.3K
                </p>
                <p className="mt-1.5 text-[13.5px] font-light text-white/62 sm:text-[15px]">
                  LinkedIn followers
                </p>
              </div>
              <div>
                <p className="font-display text-[21px] font-normal leading-[1.2] tracking-[-0.02em] text-white sm:text-[25px] xl:text-[30px]">
                  UI systems
                </p>
                <p className="mt-1.5 text-[13.5px] font-light text-white/62 sm:text-[15px]">
                  Web · App · SaaS
                </p>
              </div>
              <div>
                <p className="whitespace-nowrap font-display text-[19px] font-normal leading-[1.2] tracking-[-0.025em] text-white sm:text-[25px] xl:text-[30px]">
                  Design → Code
                </p>
                <p className="mt-1.5 text-[13.5px] font-light text-white/62 sm:text-[15px]">
                  Figma · HTML · CSS
                </p>
              </div>
            </div>

            {/* Compact mobile/tablet portrait strip */}
            <div className="mt-8 flex items-center justify-between gap-3 rounded-2xl border border-white/12 bg-white/[0.05] p-3 lg:hidden">
              <div className="flex items-center gap-3">
                <img
                  src={PROFILE.portrait}
                  alt={PROFILE.portraitAlt}
                  className="h-12 w-12 rounded-xl object-cover object-top ring-1 ring-white/15"
                />
                <div>
                  <p className="font-display text-[15px] font-semibold leading-tight text-white">
                    {PROFILE.name}
                  </p>
                  <p className="mt-0.5 text-[12px] text-white/65">
                    Product &amp; UI/UX Designer · {PROFILE.shortLocation}
                  </p>
                </div>
              </div>
              {ist ? (
                <span className="shrink-0 rounded-full border border-white/14 bg-black/50 px-2.5 py-1 font-mono text-[10px] text-lime tabular-nums">
                  {ist} IST
                </span>
              ) : null}
            </div>
          </div>

          {/* Embedded Interactive Showreel Stage */}
          <ShowreelStage
            onOpenProject={(projectId) =>
              onNavigate({ page: "case", projectId })
            }
            onOpenAllWork={() => onNavigate({ page: "work" })}
          />
        </div>
      </section>

      {/* ── 02. Expertise. (Light #FFFFFF) ── */}
      <ExpertiseSection />

      {/* ── 03. Selected Work Spotlight (Soft Light #F5F6F7) ── */}
      <section
        id="selected-work"
        data-nav-theme="light"
        aria-labelledby="home-work-heading"
        className="bg-[#F5F6F7] py-24 sm:py-32"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 pb-12 lg:flex-row lg:items-end lg:pb-14">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                  Selected Work · 01 — 04 of 0{PROJECTS.length}
                </p>
                <h2
                  id="home-work-heading"
                  className="mt-3 max-w-[18ch] font-display text-[clamp(2.4rem,5vw,4rem)] font-normal leading-[1.03] tracking-[-0.032em] text-ink"
                >
                  From <span className="blurred-word">blurred</span> ideas to{" "}
                  <span className="text-ink/55">defined products.</span>
                </h2>
              </div>
              <a
                href={routeToHash({ page: "work" })}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate({ page: "work" });
                }}
                className="group inline-flex w-fit items-center gap-2 rounded-full bg-ink px-6 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-lime hover:text-ink"
              >
                View all {PROJECTS.length} projects
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </Reveal>

          <div className="grid gap-x-7 gap-y-12 md:grid-cols-2 lg:gap-x-9 lg:gap-y-14">
            {FEATURED_PROJECTS.map((project, idx) => (
              <Reveal key={project.id} delayMs={(idx % 2) * 80}>
                <ProjectCard
                  project={project}
                  onOpen={(projectId) =>
                    onNavigate({ page: "case", projectId })
                  }
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── 04. Freelance: Upwork & Fiverr (Dark Pine #0D1411) ── */}
      <FreelanceSection onOpenContact={onOpenContact} />

      {/* ── 05. Process. Ascending Staircase (Light #FFFFFF) ── */}
      <ProcessStaircase />

      {/* ── 06. Prototypes & Front-End Lab (Dark Slate #12161F) ── */}
      <LabSection />

      {/* ── 07. Notes from LinkedIn (Soft Light #F4F5F6) ── */}
      <WritingSection />

      {/* ── 08. Signature Footer (Light Gradient + Tilted Dark Card + Giant Email) ── */}
      <SiteFooter
        onNavigate={onNavigate}
        onOpenContact={onOpenContact}
        fromCloud
      />
    </div>
  );
}
