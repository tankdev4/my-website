import { useState } from "react";
import { FreelanceSection } from "../components/FreelanceSection";
import { LabSection } from "../components/LabSection";
import { ProjectCard } from "../components/ProjectCard";
import { SiteFooter } from "../components/SiteFooter";
import { PROJECTS, type ProjectCategory } from "../data/profile";
import type { AppRoute } from "../types/route";
import { cn } from "../utils/cn";

type Filter = "All" | ProjectCategory;

const FILTERS: Filter[] = [
  "All",
  "SaaS & Dashboards",
  "Web Design",
  "Front-End",
];

interface WorkPageProps {
  onNavigate: (route: AppRoute) => void;
  onOpenContact: () => void;
}

export function WorkPage({ onNavigate, onOpenContact }: WorkPageProps) {
  const [filter, setFilter] = useState<Filter>("All");

  const visible =
    filter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  const countFor = (f: Filter) =>
    f === "All"
      ? PROJECTS.length
      : PROJECTS.filter((p) => p.category === f).length;

  return (
    <div>
      <section
        data-nav-theme="light"
        aria-labelledby="work-page-heading"
        className="bg-gradient-to-b from-[#ECEEEF] via-white to-white pb-24 pt-32 sm:pb-32 sm:pt-40"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <p className="animate-rise font-mono text-[11.5px] uppercase tracking-[0.14em] text-ink-muted">
            Selected Work · {PROJECTS.length} Case Studies
          </p>
          <h1
            id="work-page-heading"
            className="animate-rise-1 mt-4 max-w-[19ch] font-display text-[clamp(2.7rem,6.6vw,5.4rem)] font-normal leading-[1.03] tracking-[-0.036em] text-ink"
          >
            From <span className="blurred-word">blurred</span> ideas to{" "}
            <span className="light-headline-grad">
              defined digital products.
            </span>
          </h1>
          <p className="animate-rise-2 mt-6 max-w-[58ch] text-[17px] font-light leading-[1.68] text-ink-soft sm:text-[20px]">
            Selected work shaped from early concept to execution — SaaS
            dashboards, healthcare apps, responsive websites, and a hand-coded
            24-page HTML template.
          </p>

          {/* Filter bar */}
          <div className="animate-rise-3 mt-12 flex flex-wrap items-center justify-between gap-4 border-y border-line py-4">
            <div
              role="group"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-2"
            >
              {FILTERS.map((f) => {
                const active = filter === f;
                return (
                  <button
                    key={f}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(f)}
                    className={cn(
                      "inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-[13px] font-medium transition-all duration-200",
                      active
                        ? "border-ink bg-ink text-white"
                        : "border-ink/14 bg-white text-ink-soft hover:border-ink/40 hover:text-ink"
                    )}
                  >
                    <span>{f}</span>
                    <span
                      className={cn(
                        "font-mono text-[11px] tabular-nums",
                        active ? "text-lime" : "text-ink-muted"
                      )}
                    >
                      0{countFor(f)}
                    </span>
                  </button>
                );
              })}
            </div>

            <p
              aria-live="polite"
              className="font-mono text-[11.5px] text-ink-muted tabular-nums"
            >
              Showing 0{visible.length} of 0{PROJECTS.length}
            </p>
          </div>

          {/* 2-column project grid */}
          <div
            key={filter}
            className="mt-12 grid gap-x-7 gap-y-12 sm:mt-14 md:grid-cols-2 lg:gap-x-9 lg:gap-y-16"
          >
            {visible.map((project, idx) => (
              <div
                key={project.id}
                className="animate-rise"
                style={{ animationDelay: `${Math.min(idx, 5) * 60}ms` }}
              >
                <ProjectCard
                  project={project}
                  onOpen={(projectId) =>
                    onNavigate({ page: "case", projectId })
                  }
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dark Lab Archive */}
      <LabSection />

      {/* Freelance: Upwork & Fiverr */}
      <div className="bg-white pt-8">
        <FreelanceSection onOpenContact={onOpenContact} compact />
      </div>

      <SiteFooter onNavigate={onNavigate} onOpenContact={onOpenContact} />
    </div>
  );
}
