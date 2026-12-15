import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Send, X } from "lucide-react";
import { PROFILE } from "../data/profile";
import { cn } from "../utils/cn";
import { copyToClipboard } from "../utils/helpers";
import { FiverrMark, UpworkMark } from "./PlatformMarks";

const TOPICS = [
  "Freelance Project",
  "Full-time / Remote",
  "SaaS / Dashboard UI",
  "Website / HTML-CSS",
  "UI/UX Review",
];

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

export function ContactModal({ open, onClose }: ContactModalProps) {
  const [topic, setTopic] = useState(TOPICS[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [details, setDetails] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [prepared, setPrepared] = useState(false);
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const subject = `[${topic}] Inquiry from ${name.trim() || "Portfolio Visitor"}`;
  const bodyText = [
    `Hi Devang,`,
    ``,
    details.trim() || `I'd like to discuss a ${topic.toLowerCase()} opportunity.`,
    ``,
    `— ${name.trim() || "Name"}`,
    email.trim() ? `Reply to: ${email.trim()}` : "",
  ]
    .filter((line, i, arr) => !(line === "" && i === arr.length - 1))
    .join("\n");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailto = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(bodyText)}`;
    setPrepared(true);
    window.location.href = mailto;
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
    >
      <button
        type="button"
        aria-label="Close contact dialog"
        onClick={onClose}
        className="animate-fade fixed inset-0 cursor-default bg-black/65 backdrop-blur-sm"
      />

      <div className="animate-modal thin-scroll dark-surface relative z-10 max-h-[92dvh] w-full max-w-[640px] overflow-y-auto rounded-[28px] border border-white/14 bg-[#101418] p-6 text-white shadow-[0_32px_90px_rgba(0,0,0,0.65)] sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-lime">
              <span className="animate-status-dot h-2 w-2 rounded-full bg-lime" />
              Start a conversation
            </span>
            <h2
              id="contact-modal-title"
              className="mt-2 font-display text-[30px] font-medium leading-[1.08] tracking-[-0.025em] text-white sm:text-[36px]"
            >
              Let&apos;s build something clear.
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/6 text-white transition-colors hover:border-lime hover:bg-lime hover:text-ink"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Direct hire pills: Upwork & Fiverr */}
        <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <a
            href={PROFILE.links.upwork}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-3 transition-colors hover:border-upwork hover:bg-[#14A800]/15"
          >
            <span className="flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-upwork text-white">
                <UpworkMark className="h-4 w-4" />
              </span>
              <span>
                <span className="block text-[13.5px] font-semibold text-white">
                  Hire on Upwork
                </span>
                <span className="block font-mono text-[10px] text-white/55">
                  Hourly &amp; fixed-price
                </span>
              </span>
            </span>
            <ArrowUpRight className="h-4 w-4 text-white/60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lime" />
          </a>

          <a
            href={PROFILE.links.fiverr}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-3 transition-colors hover:border-fiverr hover:bg-[#1DBF73]/15"
          >
            <span className="flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-fiverr text-white">
                <FiverrMark className="h-4 w-4" />
              </span>
              <span>
                <span className="block text-[13.5px] font-semibold text-white">
                  Hire on Fiverr
                </span>
                <span className="block font-mono text-[10px] text-white/55">
                  @tankdev · Scoped gigs
                </span>
              </span>
            </span>
            <ArrowUpRight className="h-4 w-4 text-white/60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lime" />
          </a>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5 border-t border-white/10 pt-6">
          <div>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-white/55">
              I&apos;m reaching out about
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {TOPICS.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTopic(t)}
                  aria-pressed={topic === t}
                  className={cn(
                    "cursor-pointer rounded-full border px-3.5 py-1.5 text-[12.5px] font-medium transition-colors",
                    topic === t
                      ? "border-lime bg-lime text-ink"
                      : "border-white/14 bg-white/[0.03] text-white/75 hover:border-white/35 hover:text-white"
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-white/55">
                Your name
              </span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="mt-1.5 w-full rounded-xl border border-white/14 bg-white/[0.04] px-3.5 py-2.5 text-[14px] text-white placeholder:text-white/30 focus:border-lime focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-white/55">
                Your email
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="mt-1.5 w-full rounded-xl border border-white/14 bg-white/[0.04] px-3.5 py-2.5 text-[14px] text-white placeholder:text-white/30 focus:border-lime focus:outline-none"
              />
            </label>
          </div>

          <label className="block">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-white/55">
              Project or role details
            </span>
            <textarea
              rows={3}
              required
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Share a quick overview of the product, timeline, or role..."
              className="mt-1.5 w-full resize-y rounded-xl border border-white/14 bg-white/[0.04] px-3.5 py-2.5 text-[14px] text-white placeholder:text-white/30 focus:border-lime focus:outline-none"
            />
          </label>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="submit"
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-lime px-5 py-2.5 text-[13.5px] font-semibold text-ink transition-colors hover:bg-lime-deep"
            >
              <Send className="h-3.5 w-3.5" />
              Compose email
            </button>
            <button
              type="button"
              onClick={async () => {
                if (await copyToClipboard(bodyText)) {
                  setCopiedDraft(true);
                  window.setTimeout(() => setCopiedDraft(false), 2000);
                }
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/16 px-4 py-2.5 text-[13px] font-medium text-white/85 transition-colors hover:border-white/40 hover:text-white"
            >
              {copiedDraft ? (
                <Check className="h-3.5 w-3.5 text-lime" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              {copiedDraft ? "Draft copied" : "Copy message"}
            </button>
            <a
              href={PROFILE.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-white/16 px-4 py-2.5 text-[13px] font-medium text-white/85 transition-colors hover:border-white/40 hover:text-white"
            >
              WhatsApp
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {prepared ? (
            <p className="text-[12.5px] text-lime/90" role="status">
              Opening your mail client for {PROFILE.email}. If it didn&apos;t
              open, click &ldquo;Copy message&rdquo; or email directly.
            </p>
          ) : null}
        </form>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4 text-[12.5px] text-white/60">
          <button
            type="button"
            onClick={async () => {
              if (await copyToClipboard(PROFILE.email)) {
                setCopiedEmail(true);
                window.setTimeout(() => setCopiedEmail(false), 2000);
              }
            }}
            className="inline-flex cursor-pointer items-center gap-1.5 text-white/85 transition-colors hover:text-lime"
          >
            {copiedEmail ? (
              <Check className="h-3.5 w-3.5 text-lime" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
            {copiedEmail ? "Email copied!" : PROFILE.email}
          </button>
          <a href={PROFILE.phoneHref} className="hover:text-white">
            {PROFILE.phone} · Vadodara, IN
          </a>
        </div>
      </div>
    </div>
  );
}
