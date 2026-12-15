import { ArrowUpRight, Award, Download, Mail, Phone } from "lucide-react";
import { FiverrMark, LinkedInMark, UpworkMark } from "../components/PlatformMarks";
import { SiteFooter } from "../components/SiteFooter";
import {
  CERTIFICATIONS,
  CORE_SKILLS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  TOOLKIT,
} from "../data/profile";
import { routeToHash, type AppRoute } from "../types/route";
import { triggerResumePrint } from "../utils/helpers";

interface ResumePageProps {
  onNavigate: (route: AppRoute) => void;
  onOpenContact: () => void;
}

/**
 * 3-column framed editorial Resume page,
 * with live Print / Save PDF, Devang's Figma CV link, clickable projects,
 * and direct Upwork & Fiverr profile links.
 */
export function ResumePage({ onNavigate, onOpenContact }: ResumePageProps) {
  return (
    <div>
      <section
        data-nav-theme="light"
        aria-labelledby="resume-heading"
        className="bg-[#F3F4F5] px-3 pb-12 pt-24 sm:px-6 sm:pt-28"
      >
        <div className="animate-fade mx-auto max-w-[1392px] overflow-clip rounded-[26px] border border-ink/10 bg-white shadow-[0_20px_60px_-32px_rgba(17,23,28,0.14)] sm:rounded-[32px]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* ── LEFT COLUMN (25% / 3 cols) ── */}
            <aside className="border-b border-line lg:col-span-3 lg:border-b-0 lg:border-r">
              <div className="lg:sticky lg:top-24">
                <div className="border-b border-line p-6 sm:p-8">
                  <div className="flex items-center gap-3">
                    <img
                      src={PROFILE.portrait}
                      alt={PROFILE.portraitAlt}
                      className="h-12 w-12 rounded-full object-cover object-top ring-1 ring-ink/12"
                    />
                    <div>
                      <p className="font-display text-[15px] font-semibold leading-tight text-ink">
                        {PROFILE.name}
                      </p>
                      <p className="text-[12px] text-ink-muted">
                        {PROFILE.shortLocation}
                      </p>
                    </div>
                  </div>

                  <h1
                    id="resume-heading"
                    className="light-headline-grad mt-6 font-display text-[clamp(2.2rem,3.2vw,2.9rem)] font-medium leading-[1.03] tracking-[-0.035em]"
                  >
                    Experience
                    <br />
                    &amp; resume.
                  </h1>
                  <p className="mt-4 text-[14px] leading-[1.65] text-ink-soft">
                    9+ years designing user-centric digital products across web,
                    mobile, SaaS, healthcare, and enterprise platforms — plus
                    clean HTML/CSS delivery.
                  </p>

                  <div className="mt-6 flex flex-col gap-2.5">
                    <button
                      type="button"
                      onClick={triggerResumePrint}
                      className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-lime px-5 py-3 text-[13.5px] font-semibold text-ink shadow-[0_8px_22px_rgba(200,241,53,0.35)] transition-colors hover:bg-lime-deep"
                    >
                      <span>Print / Save PDF</span>
                      <Download className="h-4 w-4 stroke-[2.2]" />
                    </button>
                    <a
                      href={PROFILE.links.resume}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-ink/16 px-5 py-2.5 text-[13px] font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white"
                    >
                      <span>Open Figma CV</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                {/* Education */}
                <div className="border-b border-line p-6 sm:p-8">
                  <h2 className="font-display text-[17px] font-semibold tracking-[-0.015em] text-ink">
                    Education
                  </h2>
                  <p className="mt-3 text-[14.5px] font-semibold leading-snug text-ink">
                    {EDUCATION.institution}
                  </p>
                  <p className="mt-1 text-[13px] text-ink-soft">
                    {EDUCATION.degree}
                  </p>
                  <p className="mt-0.5 text-[12.5px] text-ink-muted">
                    {EDUCATION.university}
                  </p>
                  <p className="mt-2 font-mono text-[11.5px] text-ink-muted">
                    {EDUCATION.period} · {EDUCATION.grade}
                  </p>
                </div>

                {/* Recognition & Training */}
                <div className="border-b border-line p-6 sm:p-8">
                  <h2 className="font-display text-[17px] font-semibold tracking-[-0.015em] text-ink">
                    Recognition &amp; Training
                  </h2>
                  <ul className="mt-3.5 space-y-4">
                    {CERTIFICATIONS.map((c) => (
                      <li key={c.title}>
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.1em] text-lime-ink">
                          <Award className="h-3 w-3" />
                          {c.kind}
                        </span>
                        <p className="mt-1 text-[13.5px] font-semibold leading-snug text-ink">
                          {c.title}
                        </p>
                        <p className="mt-0.5 text-[12.5px] text-ink-muted">
                          {c.issuer} · {c.date}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Contact */}
                <div className="p-6 sm:p-8">
                  <h2 className="font-display text-[17px] font-semibold tracking-[-0.015em] text-ink">
                    Contact
                  </h2>
                  <ul className="mt-3 space-y-2.5 text-[13px] text-ink-soft">
                    <li>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="inline-flex items-center gap-2 break-all hover:text-ink"
                      >
                        <Mail className="h-3.5 w-3.5 shrink-0 text-ink-muted" />
                        {PROFILE.email}
                      </a>
                    </li>
                    <li>
                      <a
                        href={PROFILE.phoneHref}
                        className="inline-flex items-center gap-2 hover:text-ink"
                      >
                        <Phone className="h-3.5 w-3.5 shrink-0 text-ink-muted" />
                        {PROFILE.phone}
                      </a>
                    </li>
                    <li>
                      <a
                        href={PROFILE.links.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 hover:text-ink"
                      >
                        <LinkedInMark className="h-3.5 w-3.5 shrink-0 text-ink-muted" />
                        linkedin.com/in/devang-tank
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </aside>

            {/* ── CENTER COLUMN (50% / 6 cols) ── */}
            <div className="border-b border-line lg:col-span-6 lg:border-b-0 lg:border-r">
              <div className="border-b border-line px-6 py-6 sm:px-9 sm:py-7">
                <h2 className="font-display text-[26px] font-medium tracking-[-0.025em] text-ink sm:text-[28px]">
                  Where I&apos;ve worked.
                </h2>
              </div>

              <ol className="divide-y divide-line">
                {EXPERIENCE.map((job, idx) => (
                  <li
                    key={job.id}
                    className="grid gap-3 px-6 py-7 transition-colors hover:bg-cloud/55 sm:grid-cols-[40px_1fr] sm:gap-5 sm:px-9 sm:py-8"
                  >
                    <span className="pt-0.5 font-mono text-[12px] text-ink-muted tabular-nums">
                      0{idx + 1}
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
                        <span>{job.period}</span>
                        {job.duration ? <span>· {job.duration}</span> : null}
                        <span>· {job.location}</span>
                        {job.current ? (
                          <span className="rounded-full bg-lime px-2.5 py-0.5 font-semibold text-ink">
                            Current
                          </span>
                        ) : null}
                      </div>

                      <h3 className="mt-2 font-display text-[22px] font-semibold leading-[1.2] tracking-[-0.02em] text-ink sm:text-[25px]">
                        {job.companyUrl ? (
                          <a
                            href={job.companyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-baseline gap-1.5 hover:underline hover:decoration-lime-deep hover:decoration-2 hover:underline-offset-4"
                          >
                            {job.company}
                            <ArrowUpRight className="inline h-4 w-4 text-ink-muted" />
                          </a>
                        ) : (
                          job.company
                        )}
                      </h3>

                      <div className="mt-1 flex flex-wrap items-center gap-2">
                        <p className="text-[15px] font-medium text-ink-soft">
                          {job.role}
                        </p>
                        {job.recognition ? (
                          <span className="inline-flex items-center gap-1 rounded-full border border-lime-deep/60 bg-lime/35 px-2.5 py-0.5 text-[11px] font-semibold text-ink">
                            <Award className="h-3 w-3" />
                            {job.recognition}
                          </span>
                        ) : null}
                      </div>

                      <p className="mt-3.5 text-[14.5px] leading-[1.68] text-ink-soft">
                        {job.summary}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {job.focus.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-cloud px-3 py-1 text-[11.5px] font-medium text-ink-soft"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </li>
                ))}
              </ol>

              {/* Selected projects inside resume */}
              <div className="border-t border-line px-6 py-8 sm:px-9">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink-muted">
                  Key Projects
                </p>
                <div className="mt-4 space-y-3">
                  {PROJECTS.slice(0, 5).map((proj) => (
                    <a
                      key={proj.id}
                      href={routeToHash({ page: "case", projectId: proj.id })}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate({ page: "case", projectId: proj.id });
                      }}
                      className="group flex items-start justify-between gap-4 rounded-2xl border-l-2 border-lime-deep bg-cloud/70 px-4 py-3.5 transition-colors hover:bg-ink hover:text-white"
                    >
                      <div>
                        <p className="font-display text-[16px] font-semibold leading-snug">
                          {proj.title} —{" "}
                          <span className="font-normal opacity-75">
                            {proj.subtitle}
                          </span>
                        </p>
                        <p className="mt-0.5 text-[12.5px] opacity-65">
                          {proj.role} · {proj.domain}
                        </p>
                      </div>
                      <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lime group-hover:opacity-100" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* ── RIGHT COLUMN (25% / 3 cols) ── */}
            <aside className="lg:col-span-3">
              <div className="lg:sticky lg:top-24">
                {TOOLKIT.map((group) => (
                  <div key={group.group} className="border-b border-line p-6 sm:p-7">
                    <h2 className="font-display text-[17px] font-semibold tracking-[-0.015em] text-ink">
                      {group.group}
                    </h2>
                    <div className="mt-3.5 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-full bg-[#F1F2F4] px-3 py-1.5 text-[12.5px] font-normal text-ink"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}

                <div className="border-b border-line p-6 sm:p-7">
                  <h2 className="font-display text-[17px] font-semibold tracking-[-0.015em] text-ink">
                    Core skills
                  </h2>
                  <div className="mt-3.5 flex flex-wrap gap-2">
                    {CORE_SKILLS.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full bg-[#F1F2F4] px-3 py-1.5 text-[12.5px] font-normal text-ink"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Freelance profiles dark card */}
                <div className="p-6 sm:p-7">
                  <div className="dark-surface rounded-[22px] bg-pine p-5 text-white">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-lime">
                      Freelance Profiles
                    </p>
                    <p className="mt-2 font-display text-[18px] font-medium leading-snug">
                      Book me on Upwork or Fiverr.
                    </p>
                    <div className="mt-4 flex flex-col gap-2">
                      <a
                        href={PROFILE.links.upwork}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-2 text-[13px] font-medium text-white transition-colors hover:border-upwork hover:bg-upwork"
                      >
                        <span className="inline-flex items-center gap-2">
                          <UpworkMark className="h-4 w-4" />
                          Upwork
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                      <a
                        href={PROFILE.links.fiverr}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-2 text-[13px] font-medium text-white transition-colors hover:border-fiverr hover:bg-fiverr"
                      >
                        <span className="inline-flex items-center gap-2">
                          <FiverrMark className="h-4 w-4" />
                          Fiverr · @tankdev
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <SiteFooter
        onNavigate={onNavigate}
        onOpenContact={onOpenContact}
        fromCloud
      />
    </div>
  );
}
