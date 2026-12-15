import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PROFILE, WRITING_POSTS, type WritingPost } from "../data/profile";
import { cn } from "../utils/cn";
import { Reveal } from "./Reveal";

function PostBody({ post }: { post: WritingPost }) {
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-full bg-lime px-3 py-1 font-mono text-[10.5px] font-medium uppercase tracking-[0.08em] text-ink">
          {post.topic}
        </span>
        <span className="font-mono text-[11.5px] text-ink-muted">
          {post.date}
        </span>
      </div>

      <h3 className="mt-5 font-display text-[26px] font-medium leading-[1.16] tracking-[-0.025em] text-ink sm:text-[32px]">
        {post.title}
      </h3>

      <div className="mt-5 space-y-4 text-[15.5px] leading-[1.72] text-ink-soft">
        {post.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}

        {post.bullets && post.bullets.length > 0 ? (
          <ul className="space-y-2.5 py-1">
            {post.bullets.map((b) => (
              <li key={b} className="flex items-start gap-3 text-ink/90">
                <span
                  aria-hidden="true"
                  className="mt-2 h-2 w-2 shrink-0 rounded-full bg-lime-deep ring-1 ring-ink/15"
                />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        ) : null}

        {post.closing.map((c) => (
          <p key={c} className="font-medium text-ink">
            {c}
          </p>
        ))}
      </div>

      <div className="mt-7 border-t border-line pt-5">
        <a
          href={post.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-lime hover:text-ink"
        >
          Read on LinkedIn
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}

export function WritingSection() {
  const [selectedId, setSelectedId] = useState(WRITING_POSTS[0].id);
  const selected =
    WRITING_POSTS.find((p) => p.id === selectedId) ?? WRITING_POSTS[0];

  return (
    <section
      id="writing"
      data-nav-theme="light"
      aria-labelledby="writing-heading"
      className="bg-cloud py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-5 pb-12 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                Notes from LinkedIn · {PROFILE.followersExact} followers
              </p>
              <h2
                id="writing-heading"
                className="mt-3 font-display text-[clamp(2.4rem,4.8vw,3.8rem)] font-normal leading-[1.03] tracking-[-0.03em] text-ink"
              >
                Thoughts on UX &amp; AI
                <span className="text-lime-deep">.</span>
              </h2>
            </div>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-1.5 rounded-full border border-ink/15 bg-white px-5 py-2.5 text-[13.5px] font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white"
            >
              Follow on LinkedIn
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Post list */}
          <div className="space-y-2.5 lg:col-span-5">
            {WRITING_POSTS.map((post) => {
              const isSelected = post.id === selected.id;
              return (
                <div
                  key={post.id}
                  className={cn(
                    "overflow-hidden rounded-[20px] border transition-all duration-200",
                    isSelected
                      ? "border-ink bg-ink text-white shadow-[0_14px_30px_-14px_rgba(17,23,28,0.45)]"
                      : "border-ink/8 bg-white text-ink hover:border-ink/25"
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedId(post.id)}
                    aria-expanded={isSelected}
                    className="flex w-full cursor-pointer flex-col p-5 text-left"
                  >
                    <div className="flex w-full items-center justify-between gap-2 font-mono text-[11px]">
                      <span
                        className={
                          isSelected ? "text-lime" : "text-ink-muted"
                        }
                      >
                        {post.date} · {post.topic}
                      </span>
                      <ArrowRight
                        className={cn(
                          "h-3.5 w-3.5 shrink-0 transition-transform",
                          isSelected
                            ? "translate-x-0.5 text-lime"
                            : "text-ink/35"
                        )}
                      />
                    </div>
                    <span className="mt-2 font-display text-[18px] font-medium leading-[1.28] tracking-[-0.015em]">
                      {post.title}
                    </span>
                  </button>

                  {isSelected ? (
                    <div className="border-t border-line bg-white p-5 text-ink lg:hidden">
                      <PostBody post={post} />
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>

          {/* Desktop sticky reader */}
          <div className="hidden lg:col-span-7 lg:block">
            <article
              key={selected.id}
              className="animate-fade sticky top-28 rounded-[28px] border border-ink/8 bg-white p-8 shadow-[0_20px_50px_-24px_rgba(17,23,28,0.12)] xl:p-10"
            >
              <PostBody post={selected} />
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
