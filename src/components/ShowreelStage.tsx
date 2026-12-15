import { useEffect, useState } from "react";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { PROJECTS } from "../data/profile";
import { cn } from "../utils/cn";
import { DigiFixPlate } from "./DigiFixPlate";

const REEL_IDS = [
  "healthcare-saas",
  "digifix",
  "carepulse",
  "robotics-industrial",
  "healthiq",
];

const REEL_PROJECTS = REEL_IDS.map((id) =>
  PROJECTS.find((p) => p.id === id)
).filter((p): p is NonNullable<typeof p> => Boolean(p));

const SLIDE_MS = 5200;

interface ShowreelStageProps {
  onOpenProject: (projectId: string) => void;
  onOpenAllWork: () => void;
}

/**
 * Interactive high-resolution showcase reel embedded at the base of the dark hero card,
 * framed with an ambient acid-lime glow and a spinning "CHECK MY WORK" circular badge.
 */
export function ShowreelStage({
  onOpenProject,
  onOpenAllWork,
}: ShowreelStageProps) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPlaying(false);
    }
  }, []);

  useEffect(() => {
    if (!playing || hovered) return;
    const timer = window.setInterval(() => {
      setActive((i) => (i + 1) % REEL_PROJECTS.length);
    }, SLIDE_MS);
    return () => window.clearInterval(timer);
  }, [playing, hovered]);

  const current = REEL_PROJECTS[active] ?? REEL_PROJECTS[0];

  return (
    <div className="relative z-10 mx-auto mt-10 max-w-[1340px] sm:mt-14">
      {/* Ambient acid-lime glow behind the stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-4 -top-6 bottom-8 rounded-[32px] bg-lime-deep/25 blur-[72px]"
      />

      {/* Spinning "Check my work" badge */}
      <button
        type="button"
        onClick={onOpenAllWork}
        aria-label="Explore all selected work"
        className="group absolute -top-11 right-4 z-30 hidden h-[96px] w-[96px] cursor-pointer items-center justify-center rounded-full bg-lime text-ink shadow-[0_14px_36px_rgba(200,241,53,0.48)] transition-transform duration-300 hover:scale-105 sm:right-8 sm:flex md:-top-12 md:h-[108px] md:w-[108px]"
      >
        <svg
          viewBox="0 0 120 120"
          className="animate-slow-spin h-full w-full p-1"
          aria-hidden="true"
        >
          <defs>
            <path
              id="check-work-ring"
              d="M 60,60 m -43,0 a 43,43 0 1,1 86,0 a 43,43 0 1,1 -86,0"
            />
          </defs>
          <text
            fill="#11171C"
            fontSize="9.8"
            fontWeight="700"
            letterSpacing="1.6"
            className="font-display uppercase"
          >
            <textPath
              href="#check-work-ring"
              startOffset="0%"
              textLength="260"
              lengthAdjust="spacing"
            >
              CHECK MY WORK · EXPLORE ·{" "}
            </textPath>
          </text>
        </svg>
        <span className="absolute flex h-10 w-10 items-center justify-center rounded-full bg-ink text-lime transition-transform duration-300 group-hover:rotate-45">
          <ArrowUpRight className="h-4 w-4 stroke-[2.3]" />
        </span>
      </button>

      {/* Main rounded showcase frame */}
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="relative overflow-hidden rounded-[22px] border border-white/12 bg-[#13171B] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.75)] sm:rounded-[26px]"
      >
        {/* Top showcase viewport */}
        <div className="grid lg:grid-cols-12">
          {/* Visual stage */}
          <button
            type="button"
            onClick={() => onOpenProject(current.id)}
            data-cursor="View"
            aria-label={`Open ${current.title} case study`}
            className="group relative block aspect-[4/3] w-full cursor-pointer overflow-hidden bg-[#191E23] text-left sm:aspect-[16/10] lg:col-span-8 lg:aspect-[16/10]"
          >
            {REEL_PROJECTS.map((proj, idx) => {
              const isCurrent = idx === active;
              return (
                <div
                  key={proj.id}
                  aria-hidden={!isCurrent}
                  className={cn(
                    "absolute inset-0 transition-opacity duration-700 ease-out",
                    isCurrent
                      ? "z-10 opacity-100"
                      : "pointer-events-none z-0 opacity-0"
                  )}
                >
                  {proj.customPreview === "digifix" ? (
                    <DigiFixPlate variant="drawer" />
                  ) : proj.cover ? (
                    <img
                      src={proj.cover}
                      alt={proj.coverAlt}
                      loading={idx === 0 ? "eager" : "lazy"}
                      className={cn(
                        "h-full w-full object-cover object-center",
                        isCurrent && playing && "animate-ken-burns"
                      )}
                    />
                  ) : null}
                </div>
              );
            })}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-t from-black/45 to-transparent lg:hidden"
            />
            <span className="absolute left-4 top-4 z-20 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/65 px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.12em] text-white backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-lime" />
              Selected Reel · 0{active + 1} / 0{REEL_PROJECTS.length}
            </span>
          </button>

          {/* Right editorial reel rail */}
          <div className="flex flex-col justify-between border-t border-white/10 bg-[#111519] p-5 sm:p-7 lg:col-span-4 lg:border-l lg:border-t-0 lg:p-8 lg:pt-10">
            <div>
              <div className="pr-24">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-lime">
                  {current.domain}
                </span>
              </div>

              <h2 className="mt-4 font-display text-[26px] font-medium leading-[1.12] tracking-[-0.025em] text-white sm:text-[30px]">
                {current.title}
              </h2>
              <p className="mt-1.5 text-[14px] font-medium text-white/60">
                {current.subtitle}
              </p>
              <p className="mt-4 text-[14.5px] leading-[1.65] text-white/75">
                {current.summary}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {current.deliverables.slice(0, 3).map((d) => (
                  <span
                    key={d}
                    className="rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-1 text-[11.5px] text-white/70"
                  >
                    {d}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center gap-2.5 pt-4">
              <button
                type="button"
                onClick={() => onOpenProject(current.id)}
                className="group inline-flex flex-1 cursor-pointer items-center justify-between rounded-full bg-white px-5 py-3 text-[13.5px] font-semibold text-ink transition-colors duration-200 hover:bg-lime"
              >
                <span>Open case study</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? "Pause showcase reel" : "Play showcase reel"}
                title={playing ? "Pause reel" : "Play reel"}
                className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/16 bg-white/[0.05] text-white/85 transition-colors hover:border-lime hover:text-lime"
              >
                {playing ? (
                  <Pause className="h-4 w-4" />
                ) : (
                  <Play className="h-4 w-4 translate-x-[0.5px]" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Bottom slide selector bar */}
        <div
          role="tablist"
          aria-label="Featured showcase projects"
          className="grid grid-cols-5 border-t border-white/10 bg-[#0D1013]"
        >
          {REEL_PROJECTS.map((proj, idx) => {
            const isCurrent = idx === active;
            return (
              <button
                key={proj.id}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                onClick={() => setActive(idx)}
                className={cn(
                  "relative cursor-pointer border-r border-white/8 px-2.5 py-3.5 text-left transition-colors last:border-r-0 sm:px-4",
                  isCurrent
                    ? "bg-white/[0.06] text-white"
                    : "text-white/45 hover:bg-white/[0.03] hover:text-white/80"
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-0 top-0 h-[2px] origin-left transition-transform duration-300",
                    isCurrent ? "scale-x-100 bg-lime" : "scale-x-0 bg-transparent"
                  )}
                />
                <span className="block font-mono text-[10.5px] tabular-nums text-lime/80">
                  0{idx + 1}
                </span>
                <span className="mt-0.5 hidden truncate font-display text-[13px] font-medium sm:block">
                  {proj.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
