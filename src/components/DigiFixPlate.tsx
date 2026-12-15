import { DIGIFIX_ASSETS } from "../data/profile";

interface DigiFixPlateProps {
  variant?: "card" | "drawer";
}

/**
 * Faithful visual preview plate for Devang's live DigiFix HTML template,
 * composed using the project's actual logo SVG, photography, and hero copy.
 */
export function DigiFixPlate({ variant = "card" }: DigiFixPlateProps) {
  const isDrawer = variant === "drawer";

  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#1B1917] p-5 sm:p-7"
      aria-label="DigiFix electricity services website preview"
    >
      {/* Subtle architectural backdrop gradient */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 82% 18%, rgba(249, 115, 22, 0.22), transparent 52%), radial-gradient(circle at 12% 88%, rgba(244, 241, 234, 0.06), transparent 45%)",
        }}
      />

      {/* Browser window */}
      <div className="relative flex h-full w-full flex-col overflow-hidden rounded-lg border border-white/15 bg-white shadow-[0_24px_60px_rgba(0,0,0,0.45)] transition-transform duration-500 ease-out group-hover:scale-[1.02]">
        {/* Browser chrome */}
        <div className="flex items-center justify-between border-b border-neutral-200 bg-neutral-100 px-3 py-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-neutral-300" />
            <span className="h-2 w-2 rounded-full bg-neutral-300" />
            <span className="h-2 w-2 rounded-full bg-neutral-300" />
          </div>
          <span className="truncate rounded bg-white px-2.5 py-0.5 font-mono text-[10px] text-neutral-500 ring-1 ring-neutral-200">
            tankdev4.github.io/digifix
          </span>
          <span className="hidden font-mono text-[9px] text-neutral-400 sm:inline">
            24 pages
          </span>
        </div>

        {/* Site navbar */}
        <div className="flex items-center justify-between border-b border-neutral-100 bg-white px-4 py-2.5">
          <img
            src={DIGIFIX_ASSETS.logo}
            alt="DigiFix logo"
            className={isDrawer ? "h-6 w-auto" : "h-5 w-auto"}
          />
          <div className="hidden items-center gap-3 text-[9px] font-medium text-neutral-600 sm:flex">
            <span className="text-neutral-900">Home</span>
            <span>Services</span>
            <span>Projects</span>
            <span>Shop</span>
            <span>Blog</span>
          </div>
          <span className="rounded-full bg-[#111827] px-2.5 py-1 text-[9px] font-semibold text-white">
            Book online
          </span>
        </div>

        {/* Site hero */}
        <div className="grid min-h-0 flex-1 grid-cols-12 bg-[#FAF9F6]">
          <div className="col-span-7 flex flex-col justify-center p-4 sm:p-5">
            <span className="mb-2 inline-flex w-fit items-center gap-1.5 rounded-full bg-orange-50 px-2 py-0.5 text-[8px] font-semibold uppercase tracking-wider text-[#C9461C] ring-1 ring-orange-200/70">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
              Trusted Electrical Service
            </span>
            <p
              className={
                isDrawer
                  ? "text-lg font-bold leading-[1.1] tracking-tight text-[#111827] sm:text-2xl"
                  : "text-sm font-bold leading-[1.12] tracking-tight text-[#111827] sm:text-[17px]"
              }
            >
              Powering Your World Safely, Efficiently &amp; Reliably
            </p>
            <p className="mt-2 line-clamp-2 text-[9px] leading-relaxed text-neutral-500 sm:text-[10px]">
              Residential, commercial &amp; industrial installation, wiring,
              generator setup, and safety audits.
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#F97316] px-2.5 py-1 text-[9px] font-semibold text-white">
                Book An Appointment
              </span>
              <span className="hidden text-[9px] font-medium text-neutral-700 underline underline-offset-2 sm:inline">
                Learn More
              </span>
            </div>
          </div>

          <div className="relative col-span-5 h-full overflow-hidden bg-neutral-900">
            <img
              src={DIGIFIX_ASSETS.hero}
              alt="Electrician working on a circuit breaker panel from DigiFix"
              className="h-full w-full object-cover object-[18%_center]"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
            <div className="absolute bottom-2.5 left-2.5 right-2.5 hidden items-center gap-2 rounded-md bg-white/95 p-1.5 shadow-sm backdrop-blur sm:flex">
              <img
                src={DIGIFIX_ASSETS.wiring}
                alt=""
                aria-hidden="true"
                className="h-7 w-7 shrink-0 rounded object-cover"
              />
              <div className="min-w-0">
                <p className="truncate text-[8px] font-semibold text-neutral-900">
                  3 Home Layouts · Bootstrap 5
                </p>
                <p className="truncate text-[7.5px] text-neutral-500">
                  Services, Booking, Shop &amp; Blog
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
