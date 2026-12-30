import { motion, useInView, useMotionValue, useReducedMotion, type MotionValue } from "motion/react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type ReactNode,
} from "react";
import { useLang } from "./lang";

type ScrollApi = {
  /** 0 at the first section, 1 at the last. */
  progress: MotionValue<number>;
  /** Runs the callback after every scroll or resize; returns the unsubscribe. */
  subscribe: (fn: () => void) => () => void;
  scrollToId: (id: string) => void;
};

const ScrollContext = createContext<ScrollApi | null>(null);

export function useSiteScroll(): ScrollApi {
  const ctx = useContext(ScrollContext);
  if (!ctx) throw new Error("useSiteScroll must be used inside HorizontalScroller");
  return ctx;
}

/** Calls fn on mount and after every scroll or resize of the horizontal track. */
export function useScrollFrame(fn: () => void) {
  const { subscribe } = useSiteScroll();
  const latest = useRef(fn);
  latest.current = fn;
  useEffect(() => {
    const run = () => latest.current();
    run();
    return subscribe(run);
  }, [subscribe]);
}

/**
 * The page is one horizontal row that follows the language's direction. Wheel, trackpad and
 * keys move it sideways with easing; touch uses the browser's own horizontal scrolling. In a
 * right-to-left row scrollLeft runs from 0 (start) down to -(scrollWidth - clientWidth) (end);
 * in a left-to-right row it runs up to +(scrollWidth - clientWidth).
 */
export function HorizontalScroller({ children, chrome }: { children: ReactNode; chrome?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const progress = useMotionValue(0);
  const listeners = useRef(new Set<() => void>());
  const goRef = useRef<(target: number) => void>(() => {});
  const reduced = useReducedMotion();
  const { rtl, dir } = useLang();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const sign = rtl ? -1 : 1;
    const s = { target: el.scrollLeft, current: el.scrollLeft, raf: 0, animating: false };
    const max = () => el.scrollWidth - el.clientWidth;
    const clamp = (v: number) => (rtl ? Math.max(-max(), Math.min(0, v)) : Math.max(0, Math.min(max(), v)));

    const notify = () => {
      const m = max();
      progress.set(m > 0 ? Math.min(1, Math.abs(el.scrollLeft) / m) : 0);
      listeners.current.forEach((fn) => fn());
    };

    const tick = () => {
      const d = s.target - s.current;
      if (Math.abs(d) < 0.5) {
        s.current = s.target;
        el.scrollLeft = s.current;
        s.animating = false;
        return;
      }
      s.current += d * 0.11;
      el.scrollLeft = s.current;
      s.raf = requestAnimationFrame(tick);
    };

    const go = (target: number) => {
      s.target = clamp(target);
      if (reduced) {
        el.scrollLeft = s.target;
        s.current = s.target;
        return;
      }
      if (!s.animating) {
        s.animating = true;
        s.current = el.scrollLeft;
        s.raf = requestAnimationFrame(tick);
      }
    };
    goRef.current = go;

    const onScroll = () => {
      // A drag, swipe or scrollbar took over mid-glide: follow it instead of fighting it.
      if (s.animating && Math.abs(el.scrollLeft - s.current) > 2) {
        cancelAnimationFrame(s.raf);
        s.animating = false;
      }
      if (!s.animating) {
        s.current = el.scrollLeft;
        s.target = el.scrollLeft;
      }
      notify();
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return;
      if (Math.abs(e.deltaY) < Math.abs(e.deltaX)) return; // sideways trackpad swipe: native
      e.preventDefault();
      const delta = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaY;
      go(s.target + sign * delta);
    };

    const onKey = (e: KeyboardEvent) => {
      if (document.querySelector('[role="dialog"]')) return;
      const t = e.target;
      if (t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      const step = el.clientWidth * 0.6;
      const forward = rtl ? "ArrowLeft" : "ArrowRight";
      const back = rtl ? "ArrowRight" : "ArrowLeft";
      if (e.key === forward || e.key === "PageDown" || e.key === "ArrowDown") go(s.target + sign * step);
      else if (e.key === back || e.key === "PageUp" || e.key === "ArrowUp") go(s.target - sign * step);
      else if (e.key === "Home") go(0);
      else if (e.key === "End") go(sign * max());
      else return;
      e.preventDefault();
    };

    el.addEventListener("scroll", onScroll, { passive: true });
    el.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", notify);
    // Sheet refreshes can add or remove projects, which changes the row width without a resize.
    const resizeObserver = new ResizeObserver(notify);
    resizeObserver.observe(el);
    if (el.firstElementChild) resizeObserver.observe(el.firstElementChild);
    notify();
    return () => {
      cancelAnimationFrame(s.raf);
      el.removeEventListener("scroll", onScroll);
      el.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", notify);
      resizeObserver.disconnect();
    };
  }, [progress, reduced, rtl]);

  const subscribe = useCallback((fn: () => void) => {
    listeners.current.add(fn);
    return () => {
      listeners.current.delete(fn);
    };
  }, []);

  const scrollToId = useCallback((id: string) => {
    const el = ref.current;
    const target = document.getElementById(id);
    if (!el || !target) return;
    const edge = rtl ? "right" : "left";
    const delta = target.getBoundingClientRect()[edge] - el.getBoundingClientRect()[edge];
    goRef.current(el.scrollLeft + delta);
  }, [rtl]);

  const api = useMemo(() => ({ progress, subscribe, scrollToId }), [progress, subscribe, scrollToId]);

  return (
    <ScrollContext.Provider value={api}>
      {chrome}
      <div
        ref={ref}
        data-testid="scroller"
        dir={dir}
        className="no-scrollbar h-dvh w-full overflow-x-auto overflow-y-hidden overscroll-contain"
      >
        <main className="flex h-full w-max items-stretch">{children}</main>
      </div>
    </ScrollContext.Provider>
  );
}

/**
 * How far a parallax layer sits from its resting place. p is the layer's distance from the
 * screen centre in screen widths. The shift shrinks with the screen, so on a phone a title
 * never travels further than the gap that separates it from the section before it.
 */
export function parallaxShift(p: number, amount: number, viewportWidth: number): number {
  const scale = Math.min(1, viewportWidth / 1440);
  return Math.max(-1.5, Math.min(1.5, p)) * amount * scale;
}

/** Shifts its content sideways as it crosses the screen, for a sense of depth. */
export function Parallax({
  children,
  amount = 40,
  className,
}: {
  children: ReactNode;
  amount?: number;
  className?: string;
}) {
  const outer = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const reduced = useReducedMotion();
  useScrollFrame(() => {
    const el = outer.current;
    if (!el || reduced) return;
    const r = el.getBoundingClientRect();
    const vw = window.innerWidth;
    const p = (r.left + r.width / 2 - vw / 2) / vw;
    x.set(parallaxShift(p, amount, vw));
  });
  return (
    <div ref={outer} className={className}>
      <motion.div style={{ x }} className="h-full">
        {children}
      </motion.div>
    </div>
  );
}

const ease = [0.22, 1, 0.36, 1] as const;

/** Text and blocks: rise into place when they scroll into view. */
export function Rise({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.9, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

/** A line of large type that slides up from behind a mask. */
export function MaskLine({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  // The mask itself is watched: the sliding text starts fully clipped, so it never counts as in view.
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  return (
    <span ref={ref} className={`-mt-[0.2em] -mb-[0.1em] block overflow-hidden pt-[0.2em] pb-[0.32em] ${className ?? ""}`}>
      <motion.span
        className="block"
        initial={{ y: "125%" }}
        animate={{ y: inView ? 0 : "125%" }}
        transition={{ duration: 1, delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/** Images: uncover from the leading edge when they scroll into view. */
export function Unveil({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.05 });
  const { rtl } = useLang();
  const hidden = rtl ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)";
  return (
    <div ref={ref} className={className}>
      <motion.div
        initial={{ clipPath: hidden }}
        animate={{ clipPath: inView ? "inset(0 0 0 0)" : hidden }}
        transition={{ duration: 1.1, delay, ease }}
      >
        {children}
      </motion.div>
    </div>
  );
}
