import { EXPERTISE_ITEMS } from "../data/profile";
import { Reveal } from "./Reveal";

export function ExpertiseSection() {
  return (
    <section
      id="expertise"
      data-nav-theme="light"
      aria-labelledby="expertise-heading"
      className="bg-white py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 pb-12 sm:flex-row sm:items-end sm:pb-14">
            <h2
              id="expertise-heading"
              className="font-display text-[clamp(2.8rem,5.5vw,4.25rem)] font-normal leading-[1] tracking-[-0.03em] text-ink"
            >
              Expertise<span className="text-lime-deep">.</span>
            </h2>
            <p className="max-w-[38ch] text-[15px] leading-[1.6] text-ink-soft sm:text-right">
              Five disciplines honed over 9+ years — from early UX research to
              production-ready HTML &amp; CSS.
            </p>
          </div>
        </Reveal>

        <div className="border-t border-line">
          {EXPERTISE_ITEMS.map((item, idx) => (
            <Reveal key={item.num} delayMs={idx * 45}>
              <div className="expertise-row grid grid-cols-1 gap-4 border-b border-line px-1 py-8 sm:px-2 sm:py-10 md:grid-cols-12 md:items-start md:gap-8">
                <div className="expertise-left md:col-span-5">
                  <span className="expertise-num block font-mono text-[13px] font-normal tracking-[0.04em] text-ink-muted transition-colors duration-300">
                    {item.num}
                  </span>
                  <h3 className="mt-2 font-display text-[clamp(1.6rem,2.6vw,2.15rem)] font-normal tracking-[-0.025em] text-ink">
                    <span className="expertise-mask">
                      <span className="expertise-mask-track">
                        <span className="text-ink">{item.title}</span>
                        <span aria-hidden="true" className="text-lime">
                          {item.title}
                        </span>
                      </span>
                    </span>
                  </h3>
                </div>

                <div className="expertise-right md:col-span-7 md:pt-5">
                  <p className="expertise-desc text-[16.5px] font-light leading-[1.68] text-ink/88 transition-colors duration-300 sm:text-[19px] sm:leading-[1.62]">
                    {item.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="expertise-chip rounded-full border border-ink/10 bg-cloud px-3 py-1 text-[12px] font-medium text-ink-soft transition-colors duration-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
