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
 * The page is one right-to-left row. Wheel, trackpad and keys move it sideways with easing;
 * touch uses the browser's own horizontal scrolling. In a right-to-left row scrollLeft runs
 * from 0 (start) down to -(scrollWidth - clientWidth) (end).
 */
export function HorizontalScroller({ children, chrome }: { children: ReactNode; chrome?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const progress = useMotionValue(0);
  const listeners = useRef(new Set<() => void>());
  const goRef = useRef<(target: number) => void>(() => {});
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const s = { target: el.scrollLeft, current: el.scrollLeft, raf: 0, animating: false };
    const max = () => el.scrollWidth - el.clientWidth;
    const clamp = (v: number) => Math.max(-max(), Math.min(0, v));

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
      go(s.target - delta);
    };

    const onKey = (e: KeyboardEvent) => {
      if (document.querySelector('[role="dialog"]')) return;
      const t = e.target;
      if (t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      const step = el.clientWidth * 0.6;
      if (e.key === "ArrowLeft" || e.key === "PageDown" || e.key === "ArrowDown") go(s.target - step);
      else if (e.key === "ArrowRight" || e.key === "PageUp" || e.key === "ArrowUp") go(s.target + step);
      else if (e.key === "Home") go(0);
      else if (e.key === "End") go(-max());
      else return;
      e.preventDefault();
    };

    el.addEventListener("scroll", onScroll, { passive: true });
    el.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", notify);
    notify();
    return () => {
      cancelAnimationFrame(s.raf);
      el.removeEventListener("scroll", onScroll);
      el.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", notify);
    };
  }, [progress, reduced]);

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
    const delta = target.getBoundingClientRect().right - el.getBoundingClientRect().right;
    goRef.current(el.scrollLeft + delta);
  }, []);

  const api = useMemo(() => ({ progress, subscribe, scrollToId }), [progress, subscribe, scrollToId]);

  return (
    <ScrollContext.Provider value={api}>
      {chrome}
      <div
        ref={ref}
        data-testid="scroller"
        className="no-scrollbar h-dvh w-full overflow-x-auto overflow-y-hidden overscroll-contain"
      >
        <main className="flex h-full w-max items-stretch">{children}</main>
      </div>
    </ScrollContext.Provider>
  );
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
    x.set(Math.max(-1.5, Math.min(1.5, p)) * amount);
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
  return (
    <div ref={ref} className={className}>
      <motion.div
        initial={{ clipPath: "inset(0 0 0 100%)" }}
        animate={{ clipPath: inView ? "inset(0 0 0 0%)" : "inset(0 0 0 100%)" }}
        transition={{ duration: 1.1, delay, ease }}
      >
        {children}
      </motion.div>
    </div>
  );
}
