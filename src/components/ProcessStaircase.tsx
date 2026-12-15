import { useState } from "react";
import { PROCESS_STEPS } from "../data/profile";
import { cn } from "../utils/cn";
import { Reveal } from "./Reveal";

const STEP_OFFSETS = [
  "lg:mt-[224px]",
  "lg:mt-[168px]",
  "lg:mt-[112px]",
  "lg:mt-[56px]",
  "lg:mt-0",
];

/**
 * Ascending 5-step Process staircase with a
 * dashed stepped contour, soft acid-lime top gradient wash, fading vertical
 * hairlines, and reliable visibility across all viewports.
 */
export function ProcessStaircase() {
  const [focused, setFocused] = useState<number>(0);

  return (
    <section
      id="process"
      data-nav-theme="light"
      aria-labelledby="process-heading"
      className="overflow-hidden bg-white pt-24 pb-20 sm:pt-32 sm:pb-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal>
          <div className="max-w-[600px]">
            <h2
              id="process-heading"
              className="font-display text-[clamp(2.8rem,5.5vw,4.25rem)] font-normal leading-[1] tracking-[-0.03em] text-ink"
            >
              Process<span className="text-lime-deep">.</span>
            </h2>
            <p className="mt-5 text-[17px] font-light leading-[1.68] text-ink-soft sm:text-[20px]">
              Structured from first question to developer handoff — combining
              early research, clear wireframes, and iterative craft so products
              ship with fewer surprises.
            </p>
          </div>
        </Reveal>
      </div>

      {/* Desktop ascending 5-step staircase */}
      <div className="mx-auto mt-12 max-w-[1440px] px-5 sm:px-8 lg:mt-8 lg:px-6 xl:-mt-20">
        <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:items-stretch lg:gap-0">
          {PROCESS_STEPS.map((item, idx) => {
            const isFocused = focused === idx;
            return (
              <li
                key={item.step}
                onMouseEnter={() => setFocused(idx)}
                onFocus={() => setFocused(idx)}
                tabIndex={0}
                className={cn(
                  "group relative flex flex-col justify-between rounded-2xl border border-dashed border-ink/20 p-6 transition-all duration-300 lg:rounded-none lg:border-0 lg:border-t-2 lg:border-dashed lg:px-6 lg:pb-10 lg:pt-8 xl:px-7",
                  STEP_OFFSETS[idx],
                  isFocused
                    ? "border-ink/60 lg:border-t-ink"
                    : "lg:border-t-ink/30"
                )}
                style={{
                  background: isFocused
                    ? "linear-gradient(180deg, rgba(223, 255, 73, 0.42) 0%, rgba(223, 255, 73, 0.12) 45%, rgba(255, 255, 255, 0) 100%)"
                    : "linear-gradient(180deg, rgba(223, 255, 73, 0.2) 0%, rgba(223, 255, 73, 0.04) 38%, rgba(255, 255, 255, 0) 100%)",
                }}
              >
                {/* Vertical fading left divider + stepped riser on desktop */}
                {idx > 0 ? (
                  <>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -left-px -top-[2px] hidden h-[58px] border-l-2 border-dashed border-ink/30 lg:block"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -left-px bottom-0 top-[56px] hidden w-px bg-gradient-to-b from-ink/20 via-ink/10 to-transparent lg:block"
                    />
                  </>
                ) : null}

                {/* Small corner node on the stepped line */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute -top-[5px] left-6 hidden h-2.5 w-2.5 rounded-full border-2 border-ink transition-transform duration-300 lg:block",
                    isFocused ? "scale-125 bg-lime" : "bg-white"
                  )}
                />

                <Reveal delayMs={idx * 70} className="flex h-full flex-col justify-between">
                  <div>
                    <span className="font-mono text-[12px] font-medium tracking-[0.06em] text-ink-muted tabular-nums">
                      {item.step}.
                    </span>
                    <h3 className="mt-3 font-display text-[22px] font-medium leading-[1.2] tracking-[-0.02em] text-ink xl:text-[24px]">
                      {item.title}.
                    </h3>
                    <p className="mt-3.5 text-[14.5px] leading-[1.65] text-ink-soft">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-7 border-t border-ink/10 pt-3.5">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                      Output
                    </span>
                    <span className="mt-1 block text-[13px] font-semibold text-ink">
                      {item.output}
                    </span>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
