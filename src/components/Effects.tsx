import { useEffect } from "react";

/**
 * Tells CSS where the mouse is inside any [data-fx] element, as --px and --py from 0 to 1.
 * The stylesheet uses them for the light that follows the pointer and for tilting screenshots.
 */
export function Effects() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const el = e.target instanceof Element ? e.target.closest<HTMLElement>("[data-fx]") : null;
        if (!el) return;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--px", ((e.clientX - r.left) / r.width).toFixed(3));
        el.style.setProperty("--py", ((e.clientY - r.top) / r.height).toFixed(3));
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);
  return null;
}
