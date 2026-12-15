import { cn } from "../utils/cn";

interface DevangMarkProps {
  className?: string;
  title?: string;
}

/**
 * Geometric "D" monogram divided by a four-point concave negative-space star,
 * adapted from Devang Tank's personal GitHub avatar mark.
 */
export function DevangMark({ className = "h-7 w-7", title }: DevangMarkProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
    >
      {title ? <title>{title}</title> : null}
      <path
        d="M12.5 4H22.8C22.2 15.8 18.8 21.1 5 22.6V11.5C5 7.36 8.36 4 12.5 4Z"
        fill="currentColor"
      />
      <path
        d="M25.2 4H25.8C35.8 4 43.2 11.4 44.5 22.6C30.4 21.1 26.2 15.8 25.2 4Z"
        fill="currentColor"
      />
      <path
        d="M5 25.4C18.8 26.9 22.2 32.2 22.8 44H12.5C8.36 44 5 40.64 5 36.5V25.4Z"
        fill="currentColor"
      />
      <path
        d="M44.5 25.4C43.2 36.6 35.8 44 25.8 44H25.2C26.2 32.2 30.4 26.9 44.5 25.4Z"
        fill="currentColor"
      />
    </svg>
  );
}

interface BrandWordmarkProps {
  tone: "dark" | "light";
  size?: "sm" | "md" | "lg";
  className?: string;
}

/**
 * Adaptive `devang.tank` wordmark that stays crisp and high-contrast
 * on both dark obsidian and light frosted-glass surfaces.
 */
export function BrandWordmark({
  tone,
  size = "md",
  className,
}: BrandWordmarkProps) {
  const isOnDark = tone === "dark";
  const textSize =
    size === "lg"
      ? "text-[26px] sm:text-[28px]"
      : size === "sm"
        ? "text-[18px]"
        : "text-[20px] sm:text-[21px]";
  const markSize =
    size === "lg" ? "h-7 w-7" : size === "sm" ? "h-5 w-5" : "h-[22px] w-[22px]";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 font-display font-bold tracking-[-0.04em] leading-none select-none",
        textSize,
        className
      )}
    >
      <DevangMark
        className={cn(
          markSize,
          "shrink-0 transition-colors duration-300",
          isOnDark ? "text-lime" : "text-ink"
        )}
      />
      {isOnDark ? (
        <span className="wordmark-dark-grad">devang.tank</span>
      ) : (
        <span className="text-ink">
          devang
          <span
            className="mx-[1px] inline-block h-[0.26em] w-[0.26em] rounded-full bg-lime-deep align-baseline ring-1 ring-ink/20"
            aria-hidden="true"
          />
          <span className="sr-only">.</span>
          <span className="font-medium text-ink/75">tank</span>
        </span>
      )}
    </span>
  );
}
