import { cn } from "../utils/cn";

export type TransitionPhase = "idle" | "covering" | "leaving";

const COLUMNS = [0, 1, 2, 3, 4, 5];

/**
 * Fast, staggered vertical-column curtain overlay for route transitions.
 * Non-blocking when idle and skipped automatically for reduced-motion users.
 */
export function PageTransition({ phase }: { phase: TransitionPhase }) {
  if (phase === "idle") return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[80] grid grid-cols-6 overflow-hidden"
    >
      {COLUMNS.map((i) => (
        <div
          key={i}
          className={cn(
            "pt-col relative h-full w-full bg-[#0D1114]",
            phase === "covering" && "is-covering",
            phase === "leaving" && "is-leaving"
          )}
          style={{
            animationDelay: `${i * 26}ms`,
          }}
        >
          <div
            className="absolute inset-x-0 top-0 h-28"
            style={{
              background:
                "linear-gradient(180deg, rgba(223,255,73,0.88) 0%, rgba(200,241,53,0.22) 48%, rgba(13,17,20,0) 100%)",
            }}
          />
          <div
            className="absolute inset-x-0 bottom-0 h-20"
            style={{
              background:
                "linear-gradient(0deg, rgba(223,255,73,0.35) 0%, rgba(13,17,20,0) 100%)",
            }}
          />
        </div>
      ))}
    </div>
  );
}
