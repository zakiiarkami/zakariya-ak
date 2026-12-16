import * as Dialog from "@radix-ui/react-dialog";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { allProjects, toFa, type Project } from "@/data/portfolio";

/** A project opened over the site. Its address is /?project=<slug>, so it can be shared. */
export function ProjectModal({ project }: { project: Project | undefined }) {
  const navigate = useNavigate();
  const touch = useRef<{ x: number; y: number } | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  // Keep showing the last project while the close animation runs.
  const last = useRef<Project | undefined>(project);
  if (project) last.current = project;
  const shown = project ?? last.current;

  const list = shown ? allProjects.filter((p) => p.kind === shown.kind) : [];
  const at = shown ? list.findIndex((p) => p.slug === shown.slug) : -1;
  const prev = at > 0 ? list[at - 1] : undefined;
  const next = at >= 0 && at < list.length - 1 ? list[at + 1] : undefined;

  const open = (slug: string | undefined) =>
    navigate({ to: "/", search: slug ? { project: slug } : {}, resetScroll: false });

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [shown?.slug]);

  return (
    <Dialog.Root open={Boolean(project)} onOpenChange={(o) => !o && void open(undefined)}>
      <Dialog.Portal>
        <Dialog.Content
          aria-describedby={undefined}
          onKeyDown={(e) => {
            // Right-to-left: the left arrow moves forward.
            if (e.key === "ArrowLeft" && next) void open(next.slug);
            if (e.key === "ArrowRight" && prev) void open(prev.slug);
          }}
          onTouchStart={(e) => {
            const t = e.touches[0];
            touch.current = t ? { x: t.clientX, y: t.clientY } : null;
          }}
          onTouchEnd={(e) => {
            const t = e.changedTouches[0];
            const s = touch.current;
            if (!t || !s) return;
            const dx = t.clientX - s.x;
            const dy = t.clientY - s.y;
            if (Math.abs(dx) < 80 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
            if (dx > 0 && next) void open(next.slug);
            if (dx < 0 && prev) void open(prev.slug);
          }}
          className="fixed inset-0 z-50 flex flex-col bg-background outline-hidden duration-500 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:slide-out-to-bottom-10 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:slide-in-from-bottom-10"
        >
          {shown && (
            <>
              <div className="flex h-14 shrink-0 items-center justify-between border-b border-border px-4 sm:h-16 sm:px-8">
                <span dir="ltr" className="text-sm text-muted-foreground tabular-nums">
                  {shown.index} / {String(list.length).padStart(2, "0")}
                </span>
                <span className="text-xs text-muted-foreground">
                  {shown.kind === "motion" ? "موشن دیزاین" : "طراحی گرافیک"}
                </span>
                <Dialog.Close
                  className="flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm transition-colors hover:border-primary-text hover:text-primary-text"
                  aria-label="بستن پروژه"
                >
                  بستن <X className="size-4" />
                </Dialog.Close>
              </div>

              <div ref={scrollRef} className="flex-1 overflow-y-auto">
                <div className="mx-auto max-w-6xl px-5 py-10 sm:px-10 sm:py-16">
                  <div className="grid gap-8 sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] sm:items-end">
                    <div>
                      <p dir="ltr" className="text-end text-xs tracking-[0.25em] text-primary-text uppercase">
                        {shown.category}
                      </p>
                      <Dialog.Title className="mt-3 text-[clamp(2.2rem,7vw,5.5rem)] leading-[1.15] font-extrabold tracking-tight">
                        {shown.nameFa}
                      </Dialog.Title>
                      <p dir="ltr" className="mt-2 text-end text-lg font-light text-muted-foreground">
                        {shown.name}
                      </p>
                    </div>
                    <div>
                      <p className="leading-loose text-muted-foreground">{shown.description}</p>
                      <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-border pt-5 text-sm">
                        <div>
                          <dt className="text-xs text-muted-foreground">دسته</dt>
                          <dd>{shown.categoryFa}</dd>
                        </div>
                        {shown.year && (
                          <div>
                            <dt className="text-xs text-muted-foreground">سال</dt>
                            <dd className="tabular-nums">{toFa(shown.year)}</dd>
                          </div>
                        )}
                        {shown.details?.map((d) => (
                          <div key={d.label}>
                            <dt className="text-xs text-muted-foreground">{d.label}</dt>
                            <dd>{d.value}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </div>

                  <div className="mt-12 flex flex-wrap justify-center gap-4 sm:gap-6">
                    {shown.kind === "motion" && shown.video ? (
                      <video
                        key={shown.slug}
                        controls
                        playsInline
                        preload="none"
                        poster={shown.shots[0]?.src}
                        className="max-h-[80vh] w-auto max-w-full bg-art"
                      >
                        <source src={shown.video} type="video/mp4" />
                      </video>
                    ) : (
                      shown.shots.map((s) => (
                        <img
                          key={s.src}
                          src={s.src}
                          width={s.w}
                          height={s.h}
                          alt={s.alt}
                          loading="lazy"
                          decoding="async"
                          className="h-auto max-h-[85vh] w-auto max-w-full bg-art"
                        />
                      ))
                    )}
                  </div>
                  {shown.kind === "motion" && !shown.video && (
                    <p className="mt-5 text-center text-sm text-muted-foreground">
                      این یک نما از موشن است؛ ویدیوی کامل به‌زودی همین‌جا قرار می‌گیرد.
                    </p>
                  )}

                  <nav
                    aria-label="پروژه‌های دیگر"
                    className="mt-14 grid grid-cols-2 gap-4 border-t border-border pt-6 text-sm"
                  >
                    {prev ? (
                      <Link
                        to="/"
                        search={{ project: prev.slug }}
                        resetScroll={false}
                        className="group flex items-center gap-3 transition-colors hover:text-primary-text"
                      >
                        <ArrowRight className="size-4 shrink-0" />
                        <span className="min-w-0">
                          <span className="block text-xs text-muted-foreground">پروژه‌ی قبلی</span>
                          <span className="block truncate font-bold">{prev.nameFa}</span>
                        </span>
                      </Link>
                    ) : (
                      <span />
                    )}
                    {next ? (
                      <Link
                        to="/"
                        search={{ project: next.slug }}
                        resetScroll={false}
                        className="group flex items-center justify-end gap-3 text-end transition-colors hover:text-primary-text"
                      >
                        <span className="min-w-0">
                          <span className="block text-xs text-muted-foreground">پروژه‌ی بعدی</span>
                          <span className="block truncate font-bold">{next.nameFa}</span>
                        </span>
                        <ArrowLeft className="size-4 shrink-0" />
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
