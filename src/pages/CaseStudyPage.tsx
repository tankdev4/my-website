import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from "lucide-react";
import { DigiFixPlate } from "../components/DigiFixPlate";
import { FiverrMark, UpworkMark } from "../components/PlatformMarks";
import { Reveal } from "../components/Reveal";
import { SiteFooter } from "../components/SiteFooter";
import { PROFILE, PROJECTS, type Project } from "../data/profile";
import { routeToHash, type AppRoute } from "../types/route";
import { cn } from "../utils/cn";
import { copyToClipboard } from "../utils/helpers";

interface CaseStudyPageProps {
  project: Project;
  onNavigate: (route: AppRoute) => void;
  onOpenContact: () => void;
}

export function CaseStudyPage({
  project,
  onNavigate,
  onOpenContact,
}: CaseStudyPageProps) {
  const [screenIdx, setScreenIdx] = useState(0);
  const [lightboxSrc, setLightboxSrc] = useState<{
    src: string;
    alt: string;
  } | null>(null);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const screens = project.screens ?? [];
  const activeScreen = screens[screenIdx] ?? screens[0];

  useEffect(() => {
    setScreenIdx(0);
    setLightboxSrc(null);
  }, [project.id]);

  useEffect(() => {
    if (!lightboxSrc) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxSrc(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxSrc]);

  const idx = PROJECTS.findIndex((p) => p.id === project.id);
  const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(idx + 1) % PROJECTS.length];

  return (
    <div>
      {/* ── Case Study Hero ── */}
      <section
        data-nav-theme="light"
        aria-labelledby="cs-heading"
        className="bg-gradient-to-b from-[#ECEEEF] via-white to-white pb-12 pt-28 sm:pb-16 sm:pt-36"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="animate-rise flex flex-wrap items-center justify-between gap-4">
            <a
              href={routeToHash({ page: "work" })}
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ page: "work" });
              }}
              className="inline-flex items-center gap-2 rounded-full border border-ink/14 bg-white px-4 py-2 text-[13px] font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All work
            </a>
            <span className="font-mono text-[12px] text-ink-muted tabular-nums">
              {project.index} / 0{PROJECTS.length} · {project.domain}
            </span>
          </div>

          <h1
            id="cs-heading"
            className="animate-rise-1 light-headline-grad mt-8 max-w-[18ch] font-display text-[clamp(2.6rem,6.4vw,5.2rem)] font-normal leading-[1.03] tracking-[-0.036em]"
          >
            {project.title}
          </h1>
          <p className="animate-rise-1 mt-2 font-display text-[20px] font-normal text-ink-soft sm:text-[24px]">
            {project.subtitle}
          </p>

          <p className="animate-rise-2 mt-6 max-w-[62ch] text-[17px] font-light leading-[1.7] text-ink/85 sm:text-[20px]">
            {project.summary}
          </p>

          {/* "What I did:" deliverables pill strip */}
          <div className="animate-rise-2 mt-8 flex flex-wrap items-center gap-2.5">
            <span className="mr-1 text-[14px] font-semibold text-ink">
              What I did:
            </span>
            {project.deliverables.map((d) => (
              <span
                key={d}
                className="rounded-full bg-[#F1F2F4] px-4 py-1.5 text-[13.5px] font-normal text-ink"
              >
                {d}
              </span>
            ))}
          </div>

          {/* Meta + external CTAs */}
          <div className="animate-rise-3 mt-10 flex flex-col justify-between gap-6 border-y border-line py-6 lg:flex-row lg:items-center">
            <dl className="grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-3">
              <div>
                <dt className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-ink-muted">
                  Role
                </dt>
                <dd className="mt-1 text-[14px] font-medium text-ink">
                  {project.role}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-ink-muted">
                  {project.id === "digifix" ? "Scope" : "Timeline / Type"}
                </dt>
                <dd className="mt-1 text-[14px] font-medium text-ink">
                  {project.duration ?? project.category}
                </dd>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <dt className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-ink-muted">
                  Tools
                </dt>
                <dd className="mt-1 text-[14px] font-medium text-ink">
                  {project.tools.join(", ")}
                </dd>
              </div>
            </dl>

            <div className="flex shrink-0 flex-wrap items-center gap-2.5">
              {project.links.map((lk) => (
                <a
                  key={lk.href}
                  href={lk.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-5 py-2.5 text-[13.5px] font-semibold transition-colors",
                    lk.primary
                      ? "bg-ink text-white hover:bg-lime hover:text-ink"
                      : "border border-ink/18 text-ink hover:border-ink hover:bg-cloud"
                  )}
                >
                  {lk.label}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Full-width Hero Visual ── */}
      <div data-nav-theme="light" className="bg-white px-3 sm:px-6">
        <div className="animate-rise-3 mx-auto max-w-[1320px] overflow-hidden rounded-[24px] border border-ink/8 bg-[#E9EBEC] sm:rounded-[30px]">
          {project.customPreview === "digifix" ? (
            <div className="aspect-[4/3] w-full sm:aspect-[16/10]">
              <DigiFixPlate variant="drawer" />
            </div>
          ) : project.cover ? (
            <div className="relative aspect-[4/3] w-full sm:aspect-[16/10]">
              <img
                src={project.cover}
                alt={project.coverAlt}
                className="h-full w-full object-cover object-center"
              />
              <button
                type="button"
                onClick={() =>
                  setLightboxSrc({
                    src: project.cover!,
                    alt: project.coverAlt,
                  })
                }
                aria-label="Inspect full-size image"
                className="absolute bottom-4 right-4 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-ink/80 px-3.5 py-2 text-[12px] font-medium text-white backdrop-blur-md transition-colors hover:bg-lime hover:text-ink"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                Expand
              </button>
            </div>
          ) : null}
        </div>
      </div>

      {/* ── Editorial 1fr / 2fr Overview & Highlights ── */}
      <section data-nav-theme="light" className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-[1200px] space-y-20 px-5 sm:px-8">
          <Reveal className="grid gap-6 md:grid-cols-12 md:gap-12">
            <h2 className="font-display text-[28px] font-normal tracking-[-0.025em] text-ink md:col-span-4 sm:text-[32px]">
              Overview.
            </h2>
            <div className="md:col-span-8">
              <p className="text-[17px] font-light leading-[1.78] text-ink-soft sm:text-[19.5px]">
                {project.overview}
              </p>
              {project.note ? (
                <p className="mt-5 rounded-xl border border-line bg-cloud px-4 py-3 text-[13px] text-ink-muted">
                  Note: {project.note}
                </p>
              ) : null}
            </div>
          </Reveal>

          <Reveal className="grid gap-6 border-t border-line pt-16 md:grid-cols-12 md:gap-12">
            <h2 className="font-display text-[28px] font-normal tracking-[-0.025em] text-ink md:col-span-4 sm:text-[32px]">
              Key highlights.
            </h2>
            <ol className="divide-y divide-line md:col-span-8">
              {project.highlights.map((h, i) => (
                <li
                  key={h}
                  className="flex gap-5 py-5 first:pt-0 last:pb-0"
                >
                  <span className="mt-1 font-mono text-[12px] font-medium text-ink-muted tabular-nums">
                    0{i + 1}.
                  </span>
                  <p className="text-[16px] leading-[1.68] text-ink/90 sm:text-[17px]">
                    {h}
                  </p>
                </li>
              ))}
            </ol>
          </Reveal>

          {/* Multi-screen interactive gallery (e.g. Healthcare SaaS 5 screens) */}
          {screens.length > 1 && activeScreen ? (
            <Reveal className="border-t border-line pt-16">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                    Interface Screens · 0{screenIdx + 1} / 0{screens.length}
                  </p>
                  <h2 className="mt-2 font-display text-[28px] font-normal tracking-[-0.025em] text-ink sm:text-[34px]">
                    Explore the screens.
                  </h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  {screens.map((sc, i) => (
                    <button
                      key={sc.label}
                      type="button"
                      onClick={() => setScreenIdx(i)}
                      className={cn(
                        "cursor-pointer rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-colors",
                        i === screenIdx
                          ? "bg-ink text-lime"
                          : "bg-cloud text-ink-soft hover:bg-ink/10 hover:text-ink"
                      )}
                    >
                      0{i + 1} · {sc.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="relative mt-6 overflow-hidden rounded-[24px] border border-ink/10 bg-[#F2F4F7]">
                <div
                  className={cn(
                    "w-full",
                    activeScreen.isTall
                      ? "thin-scroll max-h-[680px] overflow-y-auto"
                      : "aspect-[16/10]"
                  )}
                >
                  <img
                    src={activeScreen.src}
                    alt={`${project.title} — ${activeScreen.label}`}
                    className={cn(
                      "w-full",
                      activeScreen.isTall
                        ? "h-auto object-contain"
                        : "h-full object-contain"
                    )}
                  />
                </div>

                <div className="absolute bottom-4 right-4 flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous screen"
                    onClick={() =>
                      setScreenIdx(
                        (i) => (i - 1 + screens.length) % screens.length
                      )
                    }
                    className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-ink/12 bg-white/95 text-ink shadow-md transition-colors hover:bg-ink hover:text-white"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next screen"
                    onClick={() =>
                      setScreenIdx((i) => (i + 1) % screens.length)
                    }
                    className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-ink/12 bg-white/95 text-ink shadow-md transition-colors hover:bg-ink hover:text-white"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Expand current screen"
                    onClick={() =>
                      setLightboxSrc({
                        src: activeScreen.src,
                        alt: `${project.title} — ${activeScreen.label}`,
                      })
                    }
                    className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-ink/12 bg-white/95 text-ink shadow-md transition-colors hover:bg-lime"
                  >
                    <Maximize2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <p className="mt-3 text-[14px] text-ink-soft">
                {activeScreen.caption}
                {activeScreen.isTall
                  ? " Scroll inside the frame or expand to inspect the full view."
                  : ""}
              </p>
            </Reveal>
          ) : null}

          {/* DigiFix 24-page HTML architecture */}
          {project.pageGroups ? (
            <Reveal>
              <div
                data-nav-theme="dark"
                className="dark-surface rounded-[28px] bg-slate-dark p-7 text-white sm:p-10"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-lime">
                  Template Architecture
                </p>
                <h2 className="mt-2 font-display text-[28px] font-normal tracking-[-0.02em] sm:text-[34px]">
                  24 responsive HTML pages included.
                </h2>
                <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {project.pageGroups.map((pg) => (
                    <div
                      key={pg.group}
                      className="rounded-2xl border border-white/12 bg-white/[0.04] p-5"
                    >
                      <h3 className="font-display text-[16px] font-semibold text-lime">
                        {pg.group}
                      </h3>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {pg.pages.map((p) => (
                          <span
                            key={p}
                            className="rounded-full border border-white/12 bg-black/25 px-2.5 py-1 text-[12px] text-white/80"
                          >
                            {p}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ) : null}

          {/* Visual foundation color palette */}
          {project.palette && project.palette.length > 0 ? (
            <Reveal className="border-t border-line pt-16">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                <h2 className="font-display text-[28px] font-normal tracking-[-0.025em] text-ink sm:text-[32px]">
                  Visual palette.
                </h2>
                <p className="font-mono text-[11px] text-ink-muted">
                  Click any swatch to copy hex
                </p>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
                {project.palette.map((sw, i) => (
                  <button
                    key={sw.hex}
                    type="button"
                    onClick={async () => {
                      if (await copyToClipboard(sw.hex)) {
                        setCopiedHex(sw.hex);
                        window.setTimeout(() => setCopiedHex(null), 1600);
                      }
                    }}
                    className={cn(
                      "flex h-44 cursor-pointer flex-col justify-between rounded-[20px] border border-ink/10 p-5 text-left transition-transform duration-200 hover:-translate-y-1 sm:h-52",
                      sw.darkText ? "text-ink" : "text-white"
                    )}
                    style={{ backgroundColor: sw.hex }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-[28px] font-normal leading-none opacity-85">
                        0{i + 1}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[11.5px] opacity-85">
                        {copiedHex === sw.hex ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            Copied
                          </>
                        ) : (
                          sw.hex
                        )}
                      </span>
                    </div>
                    <div>
                      <p className="font-display text-[17px] font-semibold">
                        {sw.name}
                      </p>
                      <p className="mt-0.5 text-[12.5px] opacity-75">
                        {sw.role}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </Reveal>
          ) : null}

          {/* Hire for a similar project strip */}
          <Reveal>
            <div
              data-nav-theme="dark"
              className="dark-surface flex flex-col justify-between gap-6 rounded-[28px] bg-pine p-7 text-white sm:p-10 lg:flex-row lg:items-center"
            >
              <div>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-lime">
                  Need something similar?
                </p>
                <h2 className="mt-2 font-display text-[26px] font-medium tracking-[-0.02em] sm:text-[32px]">
                  Let&apos;s design your next product.
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={PROFILE.links.upwork}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-upwork px-5 py-2.5 text-[13.5px] font-semibold text-white transition-opacity hover:opacity-90"
                >
                  <UpworkMark className="h-4 w-4" />
                  Upwork
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={PROFILE.links.fiverr}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-fiverr px-5 py-2.5 text-[13.5px] font-semibold text-white transition-opacity hover:opacity-90"
                >
                  <FiverrMark className="h-4 w-4" />
                  Fiverr
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-lime px-5 py-2.5 text-[13.5px] font-semibold text-ink transition-colors hover:bg-lime-deep"
                >
                  Message directly
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </Reveal>

          {/* Prev / Next case study */}
          <div className="grid gap-4 sm:grid-cols-2">
            <a
              href={routeToHash({ page: "case", projectId: prev.id })}
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ page: "case", projectId: prev.id });
              }}
              className="group flex flex-col justify-between rounded-[24px] border border-line bg-cloud p-6 transition-colors hover:border-ink hover:bg-ink hover:text-white sm:p-8"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted group-hover:text-lime">
                <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
                Previous project
              </span>
              <span className="mt-4 font-display text-[22px] font-medium tracking-[-0.02em] sm:text-[26px]">
                {prev.title}
              </span>
            </a>

            <a
              href={routeToHash({ page: "case", projectId: next.id })}
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ page: "case", projectId: next.id });
              }}
              className="group flex flex-col items-end justify-between rounded-[24px] border border-line bg-cloud p-6 text-right transition-colors hover:border-ink hover:bg-ink hover:text-white sm:p-8"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted group-hover:text-lime">
                Next project
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
              <span className="mt-4 font-display text-[22px] font-medium tracking-[-0.02em] sm:text-[26px]">
                {next.title}
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxSrc ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Expanded project screen"
          className="animate-fade fixed inset-0 z-[85] flex items-center justify-center bg-black/88 p-4 backdrop-blur-sm sm:p-8"
          onClick={() => setLightboxSrc(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxSrc(null)}
            aria-label="Close expanded view"
            className="fixed right-5 top-5 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white text-ink transition-colors hover:bg-lime"
          >
            <X className="h-5 w-5" />
          </button>
          <div
            className="thin-scroll max-h-[90dvh] max-w-[92vw] overflow-auto rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightboxSrc.src}
              alt={lightboxSrc.alt}
              className="block h-auto max-w-full rounded-2xl"
            />
          </div>
        </div>
      ) : null}

      <SiteFooter onNavigate={onNavigate} onOpenContact={onOpenContact} />
    </div>
  );
}
