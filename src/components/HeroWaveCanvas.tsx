import { useEffect, useRef } from "react";

/**
 * Smooth, DPR-aware topographic wave-grid canvas in signature acid-lime (#DFFF49)
 * with subtle pointer ripple and automatic pause when hidden or reduced-motion.
 */
export function HeroWaveCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const parent = canvas.parentElement;
    if (!parent) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let time = 1.2;
    let pointerX = -9999;
    let pointerY = -9999;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      const gap = width < 640 ? 52 : 62;
      const rows = Math.ceil(height / gap) + 4;
      const cols = Math.ceil(width / gap) + 4;

      const grad = ctx.createLinearGradient(0, 0, width, height);
      grad.addColorStop(0, "rgba(223, 255, 73, 0.14)");
      grad.addColorStop(0.45, "rgba(223, 255, 73, 0.42)");
      grad.addColorStop(0.8, "rgba(200, 241, 53, 0.2)");
      grad.addColorStop(1, "rgba(223, 255, 73, 0.05)");

      ctx.strokeStyle = grad;
      ctx.lineWidth = 1;

      for (let y = 0; y <= rows; y++) {
        ctx.beginPath();
        const baseY = y * gap - gap * 1.5;
        for (let x = 0; x <= cols; x++) {
          const baseX = x * gap - gap * 1.5;
          let wave =
            Math.sin(x * 0.22 + time) * Math.cos(y * 0.19 + time * 0.85) * 24 +
            Math.sin(x * 0.1 - time * 0.5 + y * 0.12) * 10;

          if (pointerX > -1000) {
            const dx = baseX - pointerX;
            const dy = baseY - pointerY;
            const dist = Math.hypot(dx, dy);
            if (dist < 260) {
              const influence = 1 - dist / 260;
              wave += Math.sin(dist * 0.04 - time * 2.2) * influence * influence * 18;
            }
          }

          const fy = baseY + wave;
          if (x === 0) ctx.moveTo(baseX, fy);
          else ctx.lineTo(baseX, fy);
        }
        ctx.stroke();
      }
    };

    const loop = () => {
      time += 0.011;
      drawFrame();
      rafId = window.requestAnimationFrame(loop);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = e.clientX - rect.left;
      pointerY = e.clientY - rect.top;
    };

    const onPointerLeave = () => {
      pointerX = -9999;
      pointerY = -9999;
    };

    const onVisibility = () => {
      if (reduceMotion) return;
      if (document.hidden) {
        if (rafId) window.cancelAnimationFrame(rafId);
        rafId = 0;
      } else if (!rafId) {
        rafId = window.requestAnimationFrame(loop);
      }
    };

    resize();
    drawFrame();

    const ro = new ResizeObserver(() => {
      resize();
      if (reduceMotion) drawFrame();
    });
    ro.observe(parent);

    if (!reduceMotion) {
      parent.addEventListener("pointermove", onPointerMove, { passive: true });
      parent.addEventListener("pointerleave", onPointerLeave);
      document.addEventListener("visibilitychange", onVisibility);
      rafId = window.requestAnimationFrame(loop);
    }

    return () => {
      ro.disconnect();
      parent.removeEventListener("pointermove", onPointerMove);
      parent.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-55 [filter:blur(0.6px)]"
    />
  );
}
