import { animate, motion, useInView, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { Fragment, useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

/** Pulls its content a little toward the mouse, like a magnet. */
export function Magnetic({
  children,
  strength = 0.3,
  className,
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.4 });
  const reduced = useReducedMotion();
  const move = (e: PointerEvent<HTMLSpanElement>) => {
    if (reduced || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * strength);
    y.set((e.clientY - r.top - r.height / 2) * strength);
  };
  const leave = () => {
    x.set(0);
    y.set(0);
  };
  return (
    <motion.span
      className={`inline-block ${className ?? ""}`}
      style={{ x: sx, y: sy }}
      onPointerMove={move}
      onPointerLeave={leave}
    >
      {children}
    </motion.span>
  );
}

/** Tilts its content in 3D toward the mouse. */
export function Tilt({ children, max = 7 }: { children: ReactNode; max?: number }) {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const sx = useSpring(rx, { stiffness: 160, damping: 18 });
  const sy = useSpring(ry, { stiffness: 160, damping: 18 });
  const reduced = useReducedMotion();
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 2 * max);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 2 * max);
  };
  const leave = () => {
    rx.set(0);
    ry.set(0);
  };
  return (
    <motion.div
      style={{ rotateX: sx, rotateY: sy, transformPerspective: 900 }}
      onPointerMove={move}
      onPointerLeave={leave}
    >
      {children}
    </motion.div>
  );
}

/** A number that counts up from zero the first time it scrolls into view. */
export function CountUp({
  value,
  format = String,
}: {
  value: number;
  format?: (n: number) => string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  const [n, setN] = useState(value);
  useEffect(() => {
    if (!inView || reduced) return;
    const controls = animate(0, value, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value, reduced]);
  return (
    <span ref={ref} className="tabular-nums">
      {format(n)}
    </span>
  );
}

/** A paragraph whose words rise in one after another when it scrolls into view. */
export function Words({ text, className }: { text: string; className?: string }) {
  return (
    <motion.p
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      transition={{ staggerChildren: 0.016 }}
    >
      {text.split(" ").map((word, i) => (
        <Fragment key={i}>
          <motion.span
            className="inline-block"
            variants={{
              hidden: { opacity: 0, y: "0.7em" },
              show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
            }}
          >
            {word}
          </motion.span>{" "}
        </Fragment>
      ))}
    </motion.p>
  );
}

/** A ring of text that turns slowly around an accent dot. */
export function SpinBadge({ text, className }: { text: string; className?: string }) {
  return (
    <div aria-hidden className={`relative size-28 ${className ?? ""}`}>
      <svg viewBox="0 0 100 100" className="spin-slow size-full fill-current">
        <defs>
          <path id="spin-badge-ring" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
        </defs>
        <text fontSize="9.2" letterSpacing="2.4">
          <textPath href="#spin-badge-ring">{text}</textPath>
        </text>
      </svg>
      <span className="absolute inset-0 m-auto size-3 rounded-full bg-primary-text" />
    </div>
  );
}
