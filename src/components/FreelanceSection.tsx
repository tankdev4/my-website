import { ArrowUpRight, MessageSquare } from "lucide-react";
import { FREELANCE_PLATFORMS } from "../data/profile";
import { cn } from "../utils/cn";
import { FiverrMark, UpworkMark } from "./PlatformMarks";
import { Reveal } from "./Reveal";

interface FreelanceSectionProps {
  onOpenContact: () => void;
  compact?: boolean;
}

/**
 * Distinct dark pine-obsidian (#0D1411) framed monolith highlighting Devang's
 * verified Upwork and Fiverr freelance profiles.
 */
export function FreelanceSection({
  onOpenContact,
  compact = false,
}: FreelanceSectionProps) {
  return (
    <section
      id="freelance"
      aria-labelledby="freelance-heading"
      className={cn(
        "bg-white px-3 sm:px-6",
        compact ? "py-10 sm:py-14" : "py-14 sm:py-20"
      )}
    >
      <div
        data-nav-theme="dark"
        className="dark-surface relative mx-auto max-w-[1392px] overflow-hidden rounded-[28px] bg-pine px-6 py-14 text-white sm:rounded-[36px] sm:px-10 sm:py-20 lg:px-16"
      >
        {/* Subtle ambient glows + dot grid */}
        <div
          aria-hidden="true"
          className="dark-dot-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 12% 15%, rgba(20, 168, 0, 0.16), transparent 45%), radial-gradient(circle at 88% 82%, rgba(29, 191, 115, 0.15), transparent 46%), radial-gradient(circle at 50% 0%, rgba(223, 255, 73, 0.08), transparent 42%)",
          }}
        />

        <div className="relative mx-auto max-w-[1200px]">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-[640px]">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/[0.05] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.13em] text-lime">
                  <span className="animate-status-dot h-2 w-2 rounded-full bg-lime" />
                  Freelance &amp; Remote Contracts
                </span>
                <h2
                  id="freelance-heading"
                  className="mt-5 font-display text-[clamp(2.25rem,4.6vw,3.6rem)] font-normal leading-[1.06] tracking-[-0.03em] text-white"
                >
                  Hire me directly on{" "}
                  <span className="text-[#69E656]">Upwork</span> or{" "}
                  <span className="text-[#3FE398]">Fiverr</span>.
                </h2>
              </div>
              <div className="flex flex-col items-start gap-3 lg:items-end lg:text-right">
                <p className="max-w-[42ch] text-[15px] leading-[1.6] text-white/70">
                  Prefer milestone escrow, structured contracts, or a scoped
                  package? Start a project directly on either profile.
                </p>
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="inline-flex cursor-pointer items-center gap-2 text-[13.5px] font-medium text-lime underline decoration-lime/40 underline-offset-4 transition-colors hover:decoration-lime"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  Or send a direct project brief
                </button>
              </div>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:mt-12 lg:gap-6">
            {FREELANCE_PLATFORMS.map((platform, idx) => {
              const isUpwork = platform.id === "upwork";
              return (
                <Reveal key={platform.id} delayMs={idx * 90}>
                  <a
                    href={platform.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="Open"
                    className={cn(
                      "group flex h-full flex-col justify-between rounded-[24px] border border-white/12 bg-white/[0.04] p-6 backdrop-blur-sm transition-all duration-300 sm:p-8",
                      isUpwork
                        ? "hover:-translate-y-1 hover:border-[#14A800]/75 hover:bg-[#132018]"
                        : "hover:-translate-y-1 hover:border-[#1DBF73]/75 hover:bg-[#11211B]"
                    )}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3.5">
                          <span
                            className={cn(
                              "inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white shadow-lg",
                              isUpwork
                                ? "bg-upwork shadow-[#14A800]/25"
                                : "bg-fiverr shadow-[#1DBF73]/25"
                            )}
                          >
                            {isUpwork ? (
                              <UpworkMark className="h-6 w-6" />
                            ) : (
                              <FiverrMark className="h-6 w-6" />
                            )}
                          </span>
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="font-display text-[24px] font-semibold leading-none tracking-[-0.02em] text-white">
                                {platform.name}
                              </h3>
                              <span className="rounded-full border border-white/14 bg-white/[0.06] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-white/75">
                                {platform.engagement}
                              </span>
                            </div>
                            <p className="mt-1.5 truncate font-mono text-[11.5px] text-white/55">
                              {platform.displayUrl}
                            </p>
                          </div>
                        </div>

                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-white/80 transition-all duration-300 group-hover:border-lime group-hover:bg-lime group-hover:text-ink">
                          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </span>
                      </div>

                      <p className="mt-6 text-[15.5px] font-light leading-[1.68] text-white/80">
                        {platform.summary}
                      </p>
                    </div>

                    <div className="mt-7 border-t border-white/10 pt-5">
                      <div className="flex flex-wrap gap-2">
                        {platform.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-white/12 bg-black/25 px-3 py-1 text-[12px] text-white/75"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="mt-5 flex items-center justify-between">
                        <span
                          className={cn(
                            "inline-flex items-center gap-1.5 font-display text-[15px] font-semibold transition-colors",
                            isUpwork
                              ? "text-[#69E656] group-hover:text-lime"
                              : "text-[#3FE398] group-hover:text-lime"
                          )}
                        >
                          {platform.cta}
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                        <span className="font-mono text-[11px] text-white/45">
                          Opens in new tab
                        </span>
                      </div>
                    </div>
                  </a>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
