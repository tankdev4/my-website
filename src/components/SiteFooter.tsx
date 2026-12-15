import { useEffect, useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { PROFILE } from "../data/profile";
import { routeToHash, type AppRoute } from "../types/route";
import { cn } from "../utils/cn";
import { copyToClipboard, useIstClock } from "../utils/helpers";
import { BrandWordmark } from "./DevangMark";
import { FiverrMark, UpworkMark } from "./PlatformMarks";

interface SiteFooterProps {
  onNavigate: (route: AppRoute) => void;
  onOpenContact: () => void;
  fromCloud?: boolean;
}

const FOOTER_LINKS: { label: string; route: AppRoute }[] = [
  { label: "Home.", route: { page: "home" } },
  { label: "About.", route: { page: "about" } },
  { label: "Work.", route: { page: "work" } },
  { label: "Resume.", route: { page: "resume" } },
];

const SOCIAL_LINKS = [
  { label: "LinkedIn", href: PROFILE.links.linkedin },
  { label: "Behance", href: PROFILE.links.behance },
  { label: "Dribbble", href: PROFILE.links.dribbble },
  { label: "GitHub", href: PROFILE.links.github },
  { label: "Figma CV", href: PROFILE.links.resume },
  { label: "Linktree", href: PROFILE.links.linktree },
];

export function SiteFooter({
  onNavigate,
  onOpenContact,
  fromCloud = false,
}: SiteFooterProps) {
  const ist = useIstClock();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(false), 2400);
    return () => window.clearTimeout(t);
  }, [copied]);

  const handleCopyEmail = async () => {
    const ok = await copyToClipboard(PROFILE.email);
    if (ok) setCopied(true);
  };

  return (
    <footer
      data-nav-theme="light"
      className={cn(
        "relative overflow-hidden pt-20 sm:pt-24 lg:pt-28",
        fromCloud
          ? "bg-gradient-to-b from-[#F4F5F6] via-[#ECEEEF] to-[#E2E4E6]"
          : "bg-gradient-to-b from-white via-[#F0F1F2] to-[#E2E4E6]"
      )}
    >
      <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="relative">
          {/* Signature tilted dark brand card */}
          <div className="dark-surface relative z-10 mb-5 flex flex-col justify-between rounded-[26px] bg-ink p-7 text-white shadow-[0_28px_56px_-18px_rgba(17,23,28,0.45)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:p-8 lg:absolute lg:-bottom-4 lg:-left-2 lg:-top-4 lg:mb-0 lg:w-[368px] lg:-rotate-[3.5deg] lg:hover:rotate-0">
            <div className="flex items-start justify-between gap-3">
              <a
                href={routeToHash({ page: "home" })}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate({ page: "home" });
                }}
                aria-label="devang.tank — back to home"
              >
                <BrandWordmark tone="dark" size="lg" />
              </a>
            </div>

            <div className="mt-10 lg:mt-auto">
              <p className="font-display text-[23px] font-medium leading-tight tracking-[-0.02em] text-white">
                Product &amp; UI/UX Designer
              </p>
              <p className="mt-2 text-[14.5px] font-light leading-relaxed text-white/72">
                SaaS, Dashboards, Design Systems &amp; HTML/CSS.
              </p>

              <div className="mt-4 flex items-center gap-2 text-[13px] text-white/70">
                <span className="animate-status-dot h-2 w-2 shrink-0 rounded-full bg-lime ring-2 ring-lime/35" />
                <span>Available for freelance &amp; full-time</span>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-white/12 pt-4">
                <a
                  href={PROFILE.links.upwork}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-[12px] font-medium text-white transition-colors hover:border-upwork hover:bg-upwork"
                >
                  <UpworkMark className="h-3.5 w-3.5" />
                  Upwork
                  <ArrowUpRight className="h-3 w-3 opacity-75" />
                </a>
                <a
                  href={PROFILE.links.fiverr}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-[12px] font-medium text-white transition-colors hover:border-fiverr hover:bg-fiverr"
                >
                  <FiverrMark className="h-3.5 w-3.5" />
                  Fiverr
                  <ArrowUpRight className="h-3 w-3 opacity-75" />
                </a>
                {ist ? (
                  <span className="ml-auto font-mono text-[10.5px] text-white/45 tabular-nums">
                    {ist} IST
                  </span>
                ) : null}
              </div>
            </div>
          </div>

          {/* Crisp overlapping white directory card */}
          <div className="relative rounded-[26px] border border-ink/6 bg-white p-6 shadow-[0_18px_48px_-24px_rgba(17,23,28,0.12)] sm:p-8 lg:py-8 lg:pl-[408px] lg:pr-10">
            <div className="grid gap-7 sm:grid-cols-12">
              {/* Navigation links */}
              <div className="sm:col-span-4">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink-muted">
                  Links
                </p>
                <ul className="mt-4 flex flex-col gap-3.5">
                  {FOOTER_LINKS.map((item) => (
                    <li key={item.label}>
                      <a
                        href={routeToHash(item.route)}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(item.route);
                        }}
                        className="inline-block font-display text-[19px] font-medium tracking-[-0.015em] text-ink underline decoration-transparent decoration-2 underline-offset-4 transition-colors hover:decoration-lime-deep"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Hire & Social */}
              <div className="space-y-5 sm:col-span-8">
                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink-muted">
                    Hire &amp; Direct Contact
                  </p>
                  <div className="mt-3.5 flex flex-wrap gap-2">
                    <a
                      href={PROFILE.links.upwork}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-upwork/30 bg-[#14A800]/[0.07] px-4 py-2 text-[13.5px] font-semibold text-ink transition-all hover:border-upwork hover:bg-upwork hover:text-white"
                    >
                      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-upwork text-white">
                        <UpworkMark className="h-3 w-3" />
                      </span>
                      Upwork
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                    </a>
                    <a
                      href={PROFILE.links.fiverr}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-fiverr/35 bg-[#1DBF73]/[0.08] px-4 py-2 text-[13.5px] font-semibold text-ink transition-all hover:border-fiverr hover:bg-fiverr hover:text-white"
                    >
                      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-fiverr text-white">
                        <FiverrMark className="h-3 w-3" />
                      </span>
                      Fiverr
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                    </a>
                    <button
                      type="button"
                      onClick={onOpenContact}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-lime px-4 py-2 text-[13.5px] font-semibold text-ink transition-colors hover:bg-lime-deep"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Send a brief
                    </button>
                    <a
                      href={PROFILE.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-ink/14 px-4 py-2 text-[13.5px] font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white"
                    >
                      WhatsApp
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                    </a>
                  </div>
                </div>

                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink-muted">
                    Social &amp; Profiles
                  </p>
                  <div className="mt-3.5 flex flex-wrap gap-2">
                    {SOCIAL_LINKS.map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full border border-ink/14 px-4 py-2 text-[13.5px] font-normal text-ink transition-all duration-200 hover:border-lime-deep hover:bg-lime/35"
                      >
                        {s.label}
                        <ArrowUpRight className="h-3 w-3 opacity-55" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Legal / meta row */}
            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4 text-[12.5px] text-ink-muted">
              <span>© {new Date().getFullYear()} devang.tank · Vadodara, India</span>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={PROFILE.phoneHref}
                  className="transition-colors hover:text-ink"
                >
                  {PROFILE.phone}
                </a>
                <button
                  type="button"
                  onClick={() =>
                    window.scrollTo({ top: 0, behavior: "smooth" })
                  }
                  className="inline-flex cursor-pointer items-center gap-1 font-medium text-ink transition-colors hover:text-lime-ink"
                >
                  Top
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Giant interactive email wordmark */}
      <div className="relative mt-10 px-4 pb-6 sm:mt-12 sm:px-8 sm:pb-7">
        <div className="mx-auto mb-1 flex max-w-[1200px] items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-ink/12 bg-white/75 px-3.5 py-1.5 font-mono text-[11px] font-medium text-ink backdrop-blur-sm transition-colors hover:border-ink hover:bg-ink hover:text-lime"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" />
                Copied {PROFILE.email}
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copy email address
              </>
            )}
          </button>
          <a
            href={`mailto:${PROFILE.email}`}
            className="font-mono text-[11px] text-ink-soft underline decoration-ink/25 underline-offset-4 transition-colors hover:text-ink"
          >
            Open mail app ↗
          </a>
        </div>

        <button
          type="button"
          onClick={handleCopyEmail}
          data-cursor={copied ? "Copied!" : "Copy"}
          aria-label={`Copy email address ${PROFILE.email}`}
          className="group mx-auto block w-fit max-w-full cursor-pointer select-none text-center focus-visible:rounded-2xl"
        >
          <span className="block font-display text-[min(15.2vw,204px)] font-extrabold leading-[0.88] tracking-[-0.045em] text-[#C4C8CC] transition-colors duration-300 group-hover:text-ink">
            devangtank
          </span>
          <span className="mt-1 block text-right font-display text-[clamp(1.2rem,3vw,2.5rem)] font-normal leading-none tracking-[-0.02em] text-[#838A91] transition-colors duration-300 group-hover:text-ink">
            00@gmail.com
          </span>
        </button>

        <span className="sr-only" role="status" aria-live="polite">
          {copied ? `Copied ${PROFILE.email} to clipboard` : ""}
        </span>
      </div>
    </footer>
  );
}
