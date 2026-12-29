import { motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { heroWords } from "@/data/portfolio";
import { usePortfolio } from "./portfolio-context";
import { Magnetic } from "./fx";
import { startField } from "./hero-field";
import { useLang } from "./lang";
import { Parallax, useSiteScroll } from "./scroll";


export function Hero() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [formed, setFormed] = useState(false);
  const reduced = useReducedMotion();
  const { scrollToId } = useSiteScroll();
  const { lang, rtl, t, ui } = useLang();
  const { profile } = usePortfolio();
  const words = heroWords.map(t);
  const Arrow = rtl ? ArrowLeft : ArrowRight;

  useEffect(() => {
    const canvas = canvasRef.current;
    const title = titleRef.current;
    if (!canvas || !title) return;
    return startField(canvas, title, () => setFormed(true), Boolean(reduced));
  }, [reduced, lang, profile.name]);

  // Never leave the name hidden if the canvas could not run.
  useEffect(() => {
    const t = window.setTimeout(() => setFormed(true), 4500);
    return () => window.clearTimeout(t);
  }, []);

  const late = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: formed ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
    transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section
      id="hero"
      aria-label={ui.heroAria}
      className="relative flex h-full w-screen shrink-0 flex-col overflow-hidden pt-14 sm:pt-16"
    >
      <canvas ref={canvasRef} aria-hidden className="absolute inset-0 size-full" />

      <div className="relative flex flex-1 flex-col justify-center px-5 sm:px-10">
        <motion.div
          {...late(0.1)}
          className="flex items-center justify-between text-xs text-muted-foreground sm:text-sm"
        >
          <span>{ui.portfolio}</span>
          <span dir="ltr" className="hidden tracking-[0.25em] uppercase sm:inline">
            {profile.roleEn}
          </span>
        </motion.div>

        <Parallax amount={-110}>
          <h1
            ref={titleRef}
            className={`mt-[3vh] text-center leading-none font-extrabold tracking-tight whitespace-nowrap transition-opacity duration-700 ${
              rtl ? "text-[clamp(4.2rem,19vw,19rem)]" : "text-[clamp(2.3rem,11.4vw,12rem)]"
            }`}
            style={{ opacity: formed ? 1 : 0 }}
          >
            {t(profile.name)}
          </h1>
        </Parallax>

        <motion.div
          {...late(0.25)}
          className="mt-[4vh] grid grid-cols-1 items-end gap-3 sm:grid-cols-[1fr_auto_1fr]"
        >
          <p className="text-center text-sm sm:text-start sm:text-lg">{t(profile.role)}</p>
          {rtl ? (
            <p
              dir="ltr"
              className="text-center text-[clamp(0.95rem,2.2vw,1.9rem)] font-light tracking-[0.35em] uppercase"
            >
              {profile.nameEn}
            </p>
          ) : (
            <p dir="rtl" lang="fa" className="text-center text-[clamp(1.1rem,2.4vw,2rem)] font-light">
              {profile.nameFa}
            </p>
          )}
          <p className="text-center text-sm text-muted-foreground sm:text-end sm:text-lg">{t(profile.born)}</p>
        </motion.div>
      </div>

      <motion.div {...late(0.45)} className="relative flex items-center justify-between gap-4 px-5 pb-5 sm:px-10">
        <div className="flex items-center gap-3">
          <Magnetic>
            <button
              type="button"
              onClick={() => scrollToId("graphic")}
              className="rounded-full bg-primary px-4 py-2.5 text-sm font-bold whitespace-nowrap text-primary-foreground transition-transform hover:scale-105 sm:px-5"
            >
              {ui.viewWork}
            </button>
          </Magnetic>
          <button
            type="button"
            onClick={() => scrollToId("contact")}
            className="rounded-full border border-border px-4 py-2.5 text-sm whitespace-nowrap transition-colors hover:border-primary-text hover:text-primary-text sm:px-5"
          >
            {ui.startProject}
          </button>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground sm:text-sm">
          <span className="whitespace-nowrap">{ui.scroll}</span>
          <Arrow className="nudge size-4 text-primary-text" />
        </div>
      </motion.div>

      <div aria-hidden className="relative overflow-hidden border-t border-border py-3">
        <div className="marquee flex w-max gap-10 text-sm whitespace-nowrap text-muted-foreground">
          {[...words, ...words, ...words, ...words].map((w, i) => (
            <span key={i} className="flex items-center gap-10">
              {w}
              <span className="size-1.5 rounded-full bg-primary-text" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
