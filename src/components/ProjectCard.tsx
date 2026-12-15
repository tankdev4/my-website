import { ArrowUpRight } from "lucide-react";
import type { Project } from "../data/profile";
import { routeToHash } from "../types/route";
import { DigiFixPlate } from "./DigiFixPlate";

interface ProjectCardProps {
  project: Project;
  onOpen: (projectId: string) => void;
}

export function ProjectCard({ project, onOpen }: ProjectCardProps) {
  const href = routeToHash({ page: "case", projectId: project.id });

  return (
    <a
      href={href}
      onClick={(e) => {
        e.preventDefault();
        onOpen(project.id);
      }}
      data-cursor="View"
      className="group block text-left focus-visible:rounded-[24px]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[22px] border border-ink/8 bg-[#E9EBEC] sm:rounded-[26px]">
        {project.customPreview === "digifix" ? (
          <DigiFixPlate variant="card" />
        ) : project.cover ? (
          <img
            src={project.cover}
            alt={project.coverAlt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
          />
        ) : null}

        {project.badge ? (
          <span className="pointer-events-none absolute left-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-ink/80 px-3 py-1 font-mono text-[10.5px] font-medium text-white backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-lime" />
            {project.badge}
          </span>
        ) : null}

        {/* Subtle corner arrow visible on touch/focus/hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-ink shadow-md backdrop-blur-sm transition-all duration-300 group-hover:bg-lime md:opacity-0 md:group-focus-visible:opacity-100"
        >
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>

      <div className="mt-4 flex items-start justify-between gap-4 px-1 sm:mt-5">
        <div className="min-w-0">
          <h3 className="font-display text-[22px] font-medium leading-[1.2] tracking-[-0.02em] text-ink transition-colors group-hover:text-ink sm:text-[25px]">
            {project.title}
          </h3>
          <p className="mt-1 text-[14.5px] text-ink-soft">
            {project.subtitle}
          </p>
        </div>
        <div className="flex shrink-0 flex-col items-end pt-1">
          <span className="rounded-full bg-ink/[0.05] px-3 py-1 text-[12px] font-medium text-ink-soft transition-colors group-hover:bg-ink group-hover:text-lime">
            {project.category}
          </span>
          {project.duration ? (
            <span className="mt-1.5 font-mono text-[11px] text-ink-muted">
              {project.duration}
            </span>
          ) : null}
        </div>
      </div>
    </a>
  );
}
