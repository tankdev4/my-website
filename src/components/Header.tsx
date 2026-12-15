import { useCallback, useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { PROFILE } from "../data/profile";
import { routeToHash, type AppRoute } from "../types/route";
import { cn } from "../utils/cn";
import { BrandWordmark } from "./DevangMark";
import { FiverrMark, LinkedInMark, UpworkMark } from "./PlatformMarks";

interface HeaderProps {
  route: AppRoute;
  onNavigate: (route: AppRoute) => void;
  onOpenContact: () => void;
}

const NAV_ITEMS: { label: string; route: AppRoute; match: AppRoute["page"][] }[] = [
  { label: "About.", route: { page: "about" }, match: ["about"] },
  { label: "Work.", route: { page: "work" }, match: ["work", "case"] },
  { label: "Resume.", route: { page: "resume" }, match: ["resume"] },
];

export function Header({ route, onNavigate, onOpenContact }: HeaderProps) {
  const [navTheme, setNavTheme] = useState<"dark" | "light">(
    route.page === "home" ? "dark" : "light"
  );
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const detectTheme = useCallback(() => {
    const y = window.scrollY;
    setScrolled(y > 32);

    // Sample the vertical center of the floating pill navbar
    const sampleY = route.page === "home" && y <= 32 ? 72 : 48;
    const sections = document.querySelectorAll<HTMLElement>("[data-nav-theme]");
    let matched: "dark" | "light" = route.page === "home" && y < 120 ? "dark" : "light";

    // Pick the innermost/last matching section covering sampleY
    for (const el of sections) {
      const rect = el.getBoundingClientRect();
      if (rect.top <= sampleY && rect.bottom >= sampleY) {
        const val = el.dataset.navTheme;
        if (val === "dark" || val === "light") {
          matched = val;
        }
      }
    }
    setNavTheme(matched);
  }, [route.page]);

  useEffect(() => {
    setMenuOpen(false);
    // Run immediately and after transition settles
    detectTheme();
    const t1 = window.setTimeout(detectTheme, 80);
    const t2 = window.setTimeout(detectTheme, 420);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [route, detectTheme]);

  useEffect(() => {
    let raf = 0;
    const onScrollOrResize = () => {
      if (!raf) {
        raf = window.requestAnimationFrame(() => {
          raf = 0;
          detectTheme();
        });
      }
    };
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);
    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [detectTheme]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const mq = window.matchMedia("(min-width: 768px)");
    const onMq = (e: MediaQueryListEvent) => {
      if (e.matches) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [menuOpen]);

  const isDark = navTheme === "dark";
  const isHomeTop = route.page === "home" && !scrolled;

  const handleLink = (e: React.MouseEvent, target: AppRoute) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(target);
  };

  return (
    <>
      {menuOpen ? (
        <button
          type="button"
          tabIndex={-1}
          aria-label="Dismiss menu backdrop"
          onClick={() => setMenuOpen(false)}
          className="animate-fade fixed inset-0 z-40 cursor-default bg-black/55 backdrop-blur-sm md:hidden"
        />
      ) : null}
      <header
        className={cn(
          "fixed inset-x-0 z-50 mx-auto max-w-[1200px] transition-[top,width] duration-300 ease-out",
          isHomeTop
            ? "top-6 w-[calc(100%-44px)] sm:top-10 sm:w-[calc(100%-80px)] lg:w-[calc(100%-96px)]"
            : "top-3.5 w-[calc(100%-28px)] sm:top-4 sm:w-[calc(100%-48px)] lg:w-[calc(100%-64px)]",
          isDark && "dark-surface"
        )}
      >
      <nav
        aria-label="Primary"
        className={cn(
          "flex h-[60px] items-center justify-between rounded-full pl-5 pr-2.5 transition-all duration-300 sm:h-[66px] sm:pl-7 sm:pr-3",
          isDark ? "glass-nav-dark" : "glass-nav-light"
        )}
      >
        {/* Brand */}
        <a
          href={routeToHash({ page: "home" })}
          onClick={(e) => handleLink(e, { page: "home" })}
          aria-label="devang.tank — Home"
          className="rounded-full transition-transform duration-200 hover:scale-[1.02]"
        >
          <BrandWordmark tone={isDark ? "dark" : "light"} />
        </a>

        {/* Desktop right controls */}
        <div className="hidden items-center gap-1.5 md:flex lg:gap-2">
          <div className="flex items-center gap-0.5">
            {NAV_ITEMS.map((item) => {
              const active = item.match.includes(route.page);
              return (
                <a
                  key={item.label}
                  href={routeToHash(item.route)}
                  onClick={(e) => handleLink(e, item.route)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative rounded-full px-3.5 py-2 text-[15px] font-medium tracking-[-0.01em] transition-colors duration-200 lg:px-4",
                    isDark
                      ? active
                        ? "bg-white/14 text-lime"
                        : "text-white/80 hover:bg-white/8 hover:text-white"
                      : active
                        ? "bg-ink text-white"
                        : "text-ink/75 hover:bg-ink/6 hover:text-ink"
                  )}
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          <span
            aria-hidden="true"
            className={cn(
              "mx-1 h-5 w-px transition-colors",
              isDark ? "bg-white/15" : "bg-ink/12"
            )}
          />

          {/* Quick profile icons: LinkedIn, Upwork, Fiverr */}
          <div className="flex items-center gap-1.5">
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              title="LinkedIn"
              className={cn(
                "inline-flex h-9 w-9 items-center justify-center rounded-full transition-all duration-200",
                isDark
                  ? "bg-white/10 text-white/85 hover:bg-[#0A66C2] hover:text-white"
                  : "bg-ink/[0.06] text-ink/80 hover:bg-[#0A66C2] hover:text-white"
              )}
            >
              <LinkedInMark className="h-3.5 w-3.5" />
            </a>
            <a
              href={PROFILE.links.upwork}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Upwork freelancer profile"
              title="Hire on Upwork"
              className={cn(
                "inline-flex h-9 w-9 items-center justify-center rounded-full transition-all duration-200",
                isDark
                  ? "bg-white/10 text-white/85 hover:bg-upwork hover:text-white"
                  : "bg-ink/[0.06] text-ink/80 hover:bg-upwork hover:text-white"
              )}
            >
              <UpworkMark className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.links.fiverr}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Fiverr profile (@tankdev)"
              title="Hire on Fiverr (@tankdev)"
              className={cn(
                "inline-flex h-9 w-9 items-center justify-center rounded-full transition-all duration-200",
                isDark
                  ? "bg-white/10 text-white/85 hover:bg-fiverr hover:text-white"
                  : "bg-ink/[0.06] text-ink/80 hover:bg-fiverr hover:text-white"
              )}
            >
              <FiverrMark className="h-4 w-4" />
            </a>
          </div>

          <button
            type="button"
            onClick={onOpenContact}
            className={cn(
              "ml-1 inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full px-4 text-[13.5px] font-semibold tracking-[-0.01em] transition-all duration-200 lg:px-5",
              isDark
                ? "bg-lime text-ink hover:bg-lime-deep"
                : "bg-ink text-white hover:bg-lime hover:text-ink"
            )}
          >
            Let&apos;s talk
            <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.2]" />
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-glass-menu"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className={cn(
              "inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full px-3.5 text-[13px] font-medium transition-colors",
              isDark
                ? "bg-white/12 text-white hover:bg-white/20"
                : "bg-ink/8 text-ink hover:bg-ink/14"
            )}
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            <span>{menuOpen ? "Close" : "Menu"}</span>
          </button>
        </div>
      </nav>

      {/* Mobile frosted glass dropdown */}
      {menuOpen ? (
        <div
          id="mobile-glass-menu"
          className={cn(
            "animate-modal mt-2.5 overflow-hidden rounded-[26px] border p-4 shadow-2xl md:hidden",
            isDark
              ? "border-white/15 bg-[#0F1317]/98 text-white"
              : "border-ink/10 bg-white/98 text-ink"
          )}
        >
          <div className="flex flex-col gap-1">
            {[
              { label: "Home.", route: { page: "home" } as AppRoute, match: ["home"] },
              ...NAV_ITEMS,
            ].map((item, idx) => {
              const active = item.match.includes(route.page);
              return (
                <a
                  key={item.label}
                  href={routeToHash(item.route)}
                  onClick={(e) => handleLink(e, item.route)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex items-center justify-between rounded-2xl px-4 py-3 font-display text-[22px] font-medium tracking-[-0.02em] transition-colors",
                    isDark
                      ? active
                        ? "bg-white/12 text-lime"
                        : "text-white/90 hover:bg-white/8"
                      : active
                        ? "bg-ink text-white"
                        : "text-ink hover:bg-ink/6"
                  )}
                >
                  <span>{item.label}</span>
                  <span
                    className={cn(
                      "font-mono text-[11px]",
                      active
                        ? isDark
                          ? "text-lime"
                          : "text-lime"
                        : isDark
                          ? "text-white/40"
                          : "text-ink/40"
                    )}
                  >
                    0{idx + 1}
                  </span>
                </a>
              );
            })}
          </div>

          <div
            className={cn(
              "mt-3 grid grid-cols-2 gap-2 border-t pt-3.5",
              isDark ? "border-white/12" : "border-ink/10"
            )}
          >
            <a
              href={PROFILE.links.upwork}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "inline-flex items-center justify-center gap-2 rounded-full border px-3 py-2.5 text-[13px] font-medium transition-colors",
                isDark
                  ? "border-white/15 bg-white/6 text-white hover:border-upwork"
                  : "border-ink/12 bg-white/80 text-ink hover:border-upwork"
              )}
            >
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-upwork text-white">
                <UpworkMark className="h-3 w-3" />
              </span>
              Upwork
              <ArrowUpRight className="h-3.5 w-3.5 opacity-65" />
            </a>
            <a
              href={PROFILE.links.fiverr}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "inline-flex items-center justify-center gap-2 rounded-full border px-3 py-2.5 text-[13px] font-medium transition-colors",
                isDark
                  ? "border-white/15 bg-white/6 text-white hover:border-fiverr"
                  : "border-ink/12 bg-white/80 text-ink hover:border-fiverr"
              )}
            >
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-fiverr text-white">
                <FiverrMark className="h-3 w-3" />
              </span>
              Fiverr
              <ArrowUpRight className="h-3.5 w-3.5 opacity-65" />
            </a>
          </div>

          <div className="mt-2.5 flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenContact();
              }}
              className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-lime px-4 py-3 text-[14px] font-semibold text-ink transition-colors hover:bg-lime-deep"
            >
              Let&apos;s talk
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className={cn(
                "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border",
                isDark
                  ? "border-white/15 bg-white/8 text-white"
                  : "border-ink/12 bg-white/80 text-ink"
              )}
            >
              <LinkedInMark className="h-4 w-4" />
            </a>
          </div>
        </div>
      ) : null}
      </header>
    </>
  );
}
