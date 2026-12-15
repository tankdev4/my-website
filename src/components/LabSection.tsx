import { ArrowUpRight } from "lucide-react";
import { LAB_ITEMS } from "../data/profile";
import { Reveal } from "./Reveal";

/**
 * Distinct dark graphite-slate (#12161F) section showcasing Devang's public
 * Figma prototypes, live browser experiments, and GitHub repositories.
 */
export function LabSection() {
  return (
    <section
      id="lab"
      data-nav-theme="dark"
      aria-labelledby="lab-heading"
      className="dark-surface relative overflow-hidden bg-slate-dark py-24 text-white sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 85% 12%, rgba(223, 255, 73, 0.09), transparent 44%), radial-gradient(circle at 12% 88%, rgba(96, 165, 250, 0.07), transparent 45%)",
        }}
      />

      <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 pb-10 sm:flex-row sm:items-end sm:pb-12">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-lime">
                Archive &amp; Experiments
              </p>
              <h2
                id="lab-heading"
                className="mt-3 font-display text-[clamp(2.25rem,4.5vw,3.5rem)] font-normal leading-[1.04] tracking-[-0.03em] text-white"
              >
                Prototypes &amp; front-end lab
                <span className="text-lime">.</span>
              </h2>
            </div>
            <p className="max-w-[36ch] text-[14.5px] leading-[1.6] text-white/65 sm:text-right">
              Direct links to public Figma files, live motion demos, and
              open-source GitHub repositories.
            </p>
          </div>
        </Reveal>

        <div className="border-t border-white/12">
          {LAB_ITEMS.map((item, idx) => (
            <Reveal key={item.name} delayMs={idx * 40}>
              <div className="group grid gap-3 border-b border-white/12 py-5 transition-colors duration-200 hover:bg-white/[0.04] sm:px-4 sm:py-6 md:grid-cols-12 md:items-center md:gap-5">
                <div className="flex items-baseline gap-3.5 md:col-span-4">
                  <span className="font-mono text-[11.5px] tabular-nums text-white/40 transition-colors group-hover:text-lime">
                    0{idx + 1}.
                  </span>
                  <h3 className="font-display text-[17.5px] font-medium tracking-[-0.015em] text-white transition-transform duration-200 group-hover:translate-x-1">
                    {item.name}
                  </h3>
                </div>

                <p className="text-[14px] leading-[1.6] text-white/68 md:col-span-4">
                  {item.description}
                </p>

                <p className="font-mono text-[11px] text-white/48 md:col-span-2">
                  {item.stack}
                </p>

                <div className="flex flex-wrap items-center gap-2 md:col-span-2 md:justify-end">
                  {item.links.map((lk) => (
                    <a
                      key={lk.href}
                      href={lk.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-white/16 bg-white/[0.04] px-3 py-1.5 text-[12px] font-medium text-white transition-all duration-200 hover:border-lime hover:bg-lime hover:text-ink"
                    >
                      {lk.label}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
