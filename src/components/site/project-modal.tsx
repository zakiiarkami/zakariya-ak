import * as Dialog from "@radix-ui/react-dialog";
import { Link, useNavigate } from "@tanstack/react-router";
import { motion, useMotionValue, useSpring } from "motion/react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { type Project, type Shot } from "@/data/portfolio";
import { useLang } from "./lang";
import { usePortfolio } from "./portfolio-context";
import { ProjectMedia } from "./project-media";

const ease = [0.22, 1, 0.36, 1] as const;

function StudyImages({
  project,
  indexes,
  eager = false,
}: {
  project: Project;
  indexes: number[];
  eager?: boolean;
}) {
  const { t } = useLang();
  const shots = indexes.map((i) => project.shots[i]).filter((s): s is Shot => Boolean(s));
  return (
    <div className={`grid gap-4 sm:gap-6 ${shots.length > 1 ? "sm:grid-cols-2" : ""}`}>
      {shots.map((s) => (
        <motion.figure
          key={s.src}
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.8, ease }}
          className="min-w-0"
        >
          <div className="flex min-h-0 items-center justify-center overflow-hidden bg-art">
            <ProjectMedia shot={s} eager={eager} />
          </div>
          <figcaption className="mt-3 text-xs text-muted-foreground">
            {t(s.caption ?? s.alt)}
          </figcaption>
        </motion.figure>
      ))}
    </div>
  );
}

function Study({ project }: { project: Project }) {
  const { t, ui, num } = useLang();
  const study = project.caseStudy;
  if (!study) return null;
  return (
    <div className="mt-12 space-y-14 sm:mt-16 sm:space-y-20">
      <StudyImages project={project} indexes={study.cover} eager />
      <dl className="grid gap-6 border-y border-border py-7 text-sm sm:grid-cols-3 sm:py-9">
        <div>
          <dt className="mb-2 text-xs text-muted-foreground">{ui.client}</dt>
          <dd>{t(study.client)}</dd>
        </div>
        <div>
          <dt className="mb-2 text-xs text-muted-foreground">{ui.role}</dt>
          <dd>{t(study.role)}</dd>
        </div>
        <div>
          <dt className="mb-2 text-xs text-muted-foreground">{ui.scope}</dt>
          <dd className="leading-loose">{study.scope.map(t).join(" / ")}</dd>
        </div>
      </dl>
      {study.sections.map((part, i) => (
        <section
          key={part.title.en}
          className="space-y-8 sm:space-y-12"
          aria-labelledby={`study-${i}`}
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.8, ease }}
            className="grid gap-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.65fr)] sm:gap-12"
          >
            <div className="flex items-baseline gap-4">
              <span className="text-sm text-primary-text tabular-nums">
                {num(String(i + 1).padStart(2, "0"))}
              </span>
              <h2 id={`study-${i}`} className="text-2xl font-bold sm:text-3xl">
                {t(part.title)}
              </h2>
            </div>
            <p className="text-sm leading-[2.1] text-muted-foreground sm:text-base">
              {t(part.body)}
            </p>
          </motion.div>
          {part.shots && <StudyImages project={project} indexes={part.shots} />}
        </section>
      ))}
      <section aria-labelledby="study-palette" className="border-t border-border pt-8">
        <h2 id="study-palette" className="mb-5 text-sm font-bold">
          {ui.palette}
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:flex sm:gap-4">
          {study.palette.map((hex, i) => (
            <motion.div
              key={hex}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08, ease }}
              className="min-w-0 flex-1"
            >
              <div style={{ backgroundColor: hex }} className="h-20 border border-border sm:h-28" />
              <p dir="ltr" className="mt-2 text-xs text-muted-foreground">
                {hex}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}

/** A project opened over the site. Search params keep both the project and the language. */
export function ProjectModal({ project }: { project: Project | undefined }) {
  const navigate = useNavigate();
  const { allProjects } = usePortfolio();
  const { t, ui, rtl, dir, num, search, latinSide } = useLang();
  const touch = useRef<{ x: number; y: number } | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const scrollYProgress = useMotionValue(0);
  const progress = useSpring(scrollYProgress, { stiffness: 150, damping: 30 });
  const last = useRef<Project | undefined>(project);
  if (project) last.current = project;
  const shown = project ?? last.current;
  const list = shown ? allProjects.filter((p) => p.kind === shown.kind) : [];
  const at = shown ? list.findIndex((p) => p.slug === shown.slug) : -1;
  const prev = at > 0 ? list[at - 1] : undefined;
  const next = at >= 0 && at < list.length - 1 ? list[at + 1] : undefined;
  const PrevArrow = rtl ? ArrowRight : ArrowLeft;
  const NextArrow = rtl ? ArrowLeft : ArrowRight;
  const open = (slug: string | undefined) =>
    navigate({ to: "/", search: search(slug), resetScroll: false });

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
    scrollYProgress.set(0);
  }, [shown?.slug, scrollYProgress]);

  return (
    <Dialog.Root open={Boolean(project)} onOpenChange={(o) => !o && void open(undefined)}>
      <Dialog.Portal>
        <Dialog.Content
          dir={dir}
          aria-describedby={undefined}
          onKeyDown={(e) => {
            if (e.key === (rtl ? "ArrowLeft" : "ArrowRight") && next) void open(next.slug);
            if (e.key === (rtl ? "ArrowRight" : "ArrowLeft") && prev) void open(prev.slug);
          }}
          onTouchStart={(e) => {
            const v = e.touches[0];
            touch.current = v ? { x: v.clientX, y: v.clientY } : null;
          }}
          onTouchEnd={(e) => {
            const v = e.changedTouches[0];
            const start = touch.current;
            if (!v || !start) return;
            const dx = v.clientX - start.x;
            const dy = v.clientY - start.y;
            if (Math.abs(dx) < 80 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
            if ((rtl ? dx > 0 : dx < 0) && next) void open(next.slug);
            if ((rtl ? dx < 0 : dx > 0) && prev) void open(prev.slug);
          }}
          className="fixed inset-0 z-50 flex flex-col bg-background outline-hidden duration-500 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:slide-out-to-bottom-10 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:slide-in-from-bottom-10"
        >
          {shown && (
            <>
              <div className="relative flex h-14 shrink-0 items-center justify-between border-b border-border px-4 sm:h-16 sm:px-8">
                <span dir="ltr" className="text-sm text-muted-foreground tabular-nums">
                  {shown.index} / {String(list.length).padStart(2, "0")}
                </span>
                <span className="text-xs text-muted-foreground">
                  {shown.caseStudy
                    ? ui.caseStudy
                    : shown.kind === "motion"
                      ? ui.kindMotion
                      : ui.kindGraphic}
                </span>
                <Dialog.Close
                  className="flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm transition-colors hover:border-primary-text hover:text-primary-text"
                  aria-label={ui.closeAria}
                >
                  {ui.close} <X className="size-4" />
                </Dialog.Close>
                <motion.div
                  className={`absolute inset-x-0 bottom-0 h-[2px] bg-primary ${rtl ? "origin-right" : "origin-left"}`}
                  style={{ scaleX: progress }}
                />
              </div>
              <div
                ref={scrollRef}
                className="min-h-0 flex-1 overflow-y-auto"
                data-testid="project-scroll"
                onScroll={(e) => {
                  const el = e.currentTarget;
                  const max = el.scrollHeight - el.clientHeight;
                  scrollYProgress.set(max > 0 ? el.scrollTop / max : 0);
                }}
              >
                <div key={shown.slug} className="mx-auto max-w-6xl px-5 py-10 sm:px-10 sm:py-16">
                  <div className="grid gap-8 sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] sm:items-end">
                    <div className="min-w-0">
                      <p className="text-xs tracking-[0.2em] text-primary-text uppercase">
                        {t(shown.category)}
                      </p>
                      <Dialog.Title className="mt-3 text-[clamp(2.2rem,7vw,5.5rem)] leading-[1.2] font-extrabold tracking-tight">
                        {t(shown.title)}
                      </Dialog.Title>
                      {shown.name !== t(shown.title) && (
                        <p
                          dir="ltr"
                          className={`mt-2 ${latinSide} text-lg font-light text-muted-foreground`}
                        >
                          {shown.name}
                        </p>
                      )}
                    </div>
                    <div>
                      <p className="leading-loose text-muted-foreground">{t(shown.description)}</p>
                      <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-border pt-5 text-sm">
                        <div>
                          <dt className="text-xs text-muted-foreground">{ui.category}</dt>
                          <dd>{t(shown.category)}</dd>
                        </div>
                        {shown.year && (
                          <div>
                            <dt className="text-xs text-muted-foreground">{ui.year}</dt>
                            <dd className="tabular-nums">{num(shown.year)}</dd>
                          </div>
                        )}
                        {shown.details?.map((d) => (
                          <div key={d.label.en}>
                            <dt className="text-xs text-muted-foreground">{t(d.label)}</dt>
                            <dd>{t(d.value)}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </div>
                  {shown.caseStudy && <Study project={shown} />}
                  <div className="mt-12 flex flex-wrap justify-center gap-4 sm:gap-6">
                    {shown.video && !shown.shots.some((s) => s.src === shown.video) && (
                      <ProjectMedia
                        shot={{
                          src: shown.video,
                          type: "video",
                          w: 1600,
                          h: 900,
                          alt: shown.title,
                          ...(shown.cover || shown.shots[0]?.poster || shown.shots[0]?.src
                            ? {
                                poster:
                                  shown.cover || shown.shots[0]?.poster || shown.shots[0]!.src,
                              }
                            : {}),
                        }}
                      />
                    )}
                    {shown.shots
                      .filter(
                        (s, i) =>
                          !shown.caseStudy ||
                          s.type === "video" ||
                          s.type === "embed" ||
                          ![
                            ...shown.caseStudy.cover,
                            ...shown.caseStudy.sections.flatMap((part) => part.shots ?? []),
                          ].includes(i),
                      )
                      .map((s) => (
                        <ProjectMedia key={s.src} shot={s} />
                      ))}
                  </div>
                  {shown.kind === "motion" &&
                    !shown.video &&
                    !shown.shots.some((s) => s.type === "video" || s.type === "embed") && (
                      <p className="mt-5 text-center text-sm text-muted-foreground">
                        {ui.stillNote}
                      </p>
                    )}
                  <nav
                    aria-label={ui.othersAria}
                    className="mt-14 grid grid-cols-2 gap-4 border-t border-border pt-6 text-sm"
                  >
                    {prev ? (
                      <Link
                        to="/"
                        search={search(prev.slug)}
                        resetScroll={false}
                        className="group flex items-center gap-3 transition-colors hover:text-primary-text"
                      >
                        <PrevArrow className="size-4 shrink-0" />
                        <span className="min-w-0">
                          <span className="block text-xs text-muted-foreground">{ui.prev}</span>
                          <span className="block truncate font-bold">{t(prev.title)}</span>
                        </span>
                      </Link>
                    ) : (
                      <span />
                    )}
                    {next ? (
                      <Link
                        to="/"
                        search={search(next.slug)}
                        resetScroll={false}
                        className="group flex items-center justify-end gap-3 text-end transition-colors hover:text-primary-text"
                      >
                        <span className="min-w-0">
                          <span className="block text-xs text-muted-foreground">{ui.next}</span>
                          <span className="block truncate font-bold">{t(next.title)}</span>
                        </span>
                        <NextArrow className="size-4 shrink-0" />
                      </Link>
                    ) : (
                      <span />
                    )}
                  </nav>
                </div>
              </div>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
