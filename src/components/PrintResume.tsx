import { createPortal } from "react-dom";
import {
  CERTIFICATIONS,
  CORE_SKILLS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  TOOLKIT,
} from "../data/profile";

/**
 * Hidden on screen; rendered directly under <body> so Print / Save as PDF
 * outputs a clean, single-page A4 résumé with verified links (incl. Upwork & Fiverr).
 */
export function PrintResume() {
  if (typeof document === "undefined") return null;

  return createPortal(
    <div
      id="print-resume"
      aria-hidden="true"
      className="print-only font-sans text-[#11171C]"
    >
      <header className="flex items-end justify-between border-b-2 border-[#11171C] pb-3.5">
        <div>
          <p className="font-display text-[28px] font-bold leading-none tracking-[-0.03em]">
            {PROFILE.name}
          </p>
          <p className="mt-1 text-[13px] font-medium text-[#3B444C]">
            {PROFILE.role} · {PROFILE.secondaryRole}
          </p>
        </div>
        <div className="text-right text-[10px] leading-[1.5] text-[#3B444C]">
          <div>
            {PROFILE.email} · {PROFILE.phone}
          </div>
          <div>{PROFILE.location}</div>
          <div>linkedin.com/in/devang-tank · github.com/tankdev4</div>
          <div>
            upwork.com/freelancers/~01b8d69b4a021e845b · fiverr.com/tankdev
          </div>
        </div>
      </header>

      <div className="mt-4 grid grid-cols-[1.55fr_0.85fr] gap-6">
        <div className="space-y-4">
          <section>
            <h2 className="border-b border-[#D0D5DA] pb-1 font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#4A525A]">
              Profile
            </h2>
            <p className="mt-1.5 text-[10.5px] leading-[1.52] text-[#22292F]">
              Product Designer and UI/UX Designer with 9+ years of experience
              turning complex workflows into clear, scalable interfaces across
              SaaS dashboards, healthcare, CRM, e-commerce, and enterprise web
              platforms. Skilled from UX research, wireframing, and Figma design
              systems through responsive HTML5, CSS3, SASS, and Bootstrap 5.
            </p>
          </section>

          <section>
            <h2 className="border-b border-[#D0D5DA] pb-1 font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#4A525A]">
              Experience
            </h2>
            <div className="mt-2 space-y-2.5">
              {EXPERIENCE.map((job) => (
                <div key={job.id}>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-[11.5px] font-semibold text-[#11171C]">
                      {job.role} —{" "}
                      <span className="font-normal text-[#3B444C]">
                        {job.company}
                      </span>
                    </h3>
                    <span className="shrink-0 font-mono text-[9.5px] text-[#4A525A]">
                      {job.period}
                    </span>
                  </div>
                  <p className="text-[9.5px] text-[#5B646C]">
                    {job.location}
                    {job.recognition ? ` · ${job.recognition}` : ""}
                  </p>
                  <p className="mt-0.5 text-[10px] leading-[1.45] text-[#22292F]">
                    {job.summary}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="border-b border-[#D0D5DA] pb-1 font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#4A525A]">
              Selected Projects
            </h2>
            <ul className="mt-1.5 space-y-1 text-[10px] leading-[1.42] text-[#22292F]">
              {PROJECTS.slice(0, 5).map((p) => (
                <li key={p.id}>
                  <strong>{p.title}</strong> ({p.domain}) — {p.summary}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="space-y-4">
          <section>
            <h2 className="border-b border-[#D0D5DA] pb-1 font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#4A525A]">
              Education
            </h2>
            <p className="mt-1.5 text-[10.5px] font-semibold">
              {EDUCATION.degree}
            </p>
            <p className="text-[10px] text-[#3B444C]">
              {EDUCATION.institution} · {EDUCATION.university}
            </p>
            <p className="font-mono text-[9.5px] text-[#5B646C]">
              {EDUCATION.period} · {EDUCATION.grade}
            </p>
          </section>

          <section>
            <h2 className="border-b border-[#D0D5DA] pb-1 font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#4A525A]">
              Recognition &amp; Training
            </h2>
            <ul className="mt-1.5 space-y-1.5 text-[10px]">
              {CERTIFICATIONS.map((c) => (
                <li key={c.title}>
                  <div className="font-semibold">{c.title}</div>
                  <div className="text-[#4A525A]">
                    {c.issuer} · {c.date}
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="border-b border-[#D0D5DA] pb-1 font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#4A525A]">
              Core Skills
            </h2>
            <p className="mt-1.5 text-[9.8px] leading-[1.52] text-[#22292F]">
              {CORE_SKILLS.join(" · ")}
            </p>
          </section>

          {TOOLKIT.map((group) => (
            <section key={group.group}>
              <h2 className="border-b border-[#D0D5DA] pb-1 font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#4A525A]">
                {group.group}
              </h2>
              <p className="mt-1.5 text-[9.8px] leading-[1.5] text-[#22292F]">
                {group.items.join(" · ")}
              </p>
            </section>
          ))}

          <section>
            <h2 className="border-b border-[#D0D5DA] pb-1 font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#4A525A]">
              Portfolio &amp; Freelance
            </h2>
            <ul className="mt-1.5 space-y-0.5 text-[9.5px] leading-[1.45] text-[#22292F]">
              <li>Behance: behance.net/devang-tank</li>
              <li>Dribbble: dribbble.com/devangtank</li>
              <li>Upwork: upwork.com/freelancers/~01b8d69b4a021e845b</li>
              <li>Fiverr: fiverr.com/tankdev</li>
              <li>Live Demo: tankdev4.github.io/digifix</li>
            </ul>
          </section>
        </div>
      </div>
    </div>,
    document.body
  );
}
