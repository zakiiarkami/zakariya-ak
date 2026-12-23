import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState } from "react";
import { useLang } from "./lang";


/** A circle that trails the mouse; it grows and names the action over works and videos. */
export function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 260, damping: 26, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 260, damping: 26, mass: 0.6 });
  const { ui } = useLang();
  const labels: Record<string, string> = { view: ui.view, play: ui.play };
  const [mode, setMode] = useState("idle");
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    setEnabled(true);
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const el = e.target instanceof Element ? e.target.closest("[data-cursor]") : null;
      const next =
        (el instanceof HTMLElement ? el.dataset["cursor"] : undefined) ??
        (e.target instanceof Element && e.target.closest("a,button") ? "link" : "idle");
      setMode((prev) => (prev === next ? prev : next));
    };
    const leave = () => setMode("hidden");
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [x, y]);

  if (!enabled) return null;
  const label = labels[mode];
  const size = label ? 92 : mode === "link" ? 14 : 34;

  return (
    <motion.div
      aria-hidden
      data-testid="cursor"
      className="pointer-events-none fixed top-0 left-0 z-[100]"
      style={{ x: sx, y: sy }}
    >
      <motion.div
        className={`flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border text-xs font-bold ${
          label || mode === "link"
            ? "border-primary bg-primary text-primary-foreground"
            : "border-primary-text bg-transparent"
        }`}
        animate={{ width: size, height: size, opacity: mode === "hidden" ? 0 : 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
      >
        {label}
      </motion.div>
    </motion.div>
  );
}
