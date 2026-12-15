import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "../utils/cn";

/**
 * Floating morphing acid-lime hover badge for elements carrying `data-cursor="View"`.
 * Keeps the native OS cursor intact for snappy usability, and only activates on
 * desktop fine-pointer devices without reduced motion.
 */
export function CursorBadge({ resetKey }: { resetKey: string }) {
  const badgeRef = useRef<HTMLDivElement | null>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    setLabel(null);
  }, [resetKey]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(fine.matches && !reduce.matches);
    update();
    fine.addEventListener("change", update);
    reduce.addEventListener("change", update);
    return () => {
      fine.removeEventListener("change", update);
      reduce.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let targetX = -200;
    let targetY = -200;
    let currentX = -200;
    let currentY = -200;
    let rafId = 0;

    const tick = () => {
      currentX += (targetX - currentX) * 0.2;
      currentY += (targetY - currentY) * 0.2;
      if (badgeRef.current) {
        badgeRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      }
      if (
        Math.abs(targetX - currentX) > 0.25 ||
        Math.abs(targetY - currentY) > 0.25
      ) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        "[data-cursor]"
      );
      const next = el?.dataset.cursor?.trim() || null;
      setLabel((prev) => {
        if (prev === null && next !== null) {
          currentX = targetX;
          currentY = targetY;
        }
        return next;
      });
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    const onLeave = () => setLabel(null);
    const onScroll = () => setLabel(null);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={badgeRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[90] -ml-11 -mt-11 will-change-transform"
    >
      <div
        className={cn(
          "cursor-blob flex h-[88px] w-[88px] items-center justify-center gap-1 bg-lime text-[13.5px] font-semibold tracking-[-0.01em] text-ink shadow-[0_14px_34px_rgba(200,241,53,0.42)] transition-all duration-300 ease-out",
          label ? "scale-100 opacity-100" : "scale-0 opacity-0"
        )}
      >
        <span>{label ?? "View"}</span>
        {label === "View" || label === "Open" ? (
          <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.2]" />
        ) : null}
      </div>
    </div>
  );
}
