import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowLeft, Mail, Phone, Play, Send } from "lucide-react";
import {
  categories,
  graphicProjects,
  motionProjects,
  profile,
  timeline,
  toFa,
  type Project,
  type Shot,
} from "@/data/portfolio";
import { MaskLine, Parallax, Rise, Unveil, useSiteScroll } from "./scroll";

// --H is the height of a project's artwork row and --g the gap between stacked images.
const sectionClass =
  "relative flex h-full shrink-0 items-center gap-[9vw] px-[7vw] pt-16 pb-6 [--H:42vh] [--g:1.2vh] sm:gap-[7vw] sm:px-[6vw] sm:pt-20 sm:[--H:54vh]";

const giant = "text-[clamp(3.6rem,15vw,15rem)] leading-[1.05] font-extrabold tracking-tight";

function Art({ shot, rows, eager = false }: { shot: Shot; rows: number; eager?: boolean }) {
  const ratio = shot.w / shot.h;
  return (
    <div
      className="overflow-hidden bg-art"
      style={{
        height: `min(calc((var(--H) - ${rows - 1} * var(--g)) / ${rows}), calc(84vw / ${ratio}))`,
        aspectRatio: `${shot.w} / ${shot.h}`,
      }}
    >
      <img
        src={shot.src}
        {...(shot.sm ? { srcSet: `${shot.sm} ${Math.floor(shot.w / 2)}w, ${shot.src} ${shot.w}w` } : {})}
        sizes={`(max-width: 640px) 84vw, ${Math.round((54 / rows) * ratio)}vh`}
        width={shot.w}
        height={shot.h}
        alt={shot.alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />
    </div>
  );
}

function ProjectHeader({ project }: { project: Project }) {
  return (
    <Rise>
      <header className="flex items-end justify-between gap-10 border-b border-border pb-[1.4vh]">
        <div className="flex items-baseline gap-4">
          <span dir="ltr" className="text-[clamp(1.6rem,4.6vh,3rem)] font-light text-muted-foreground tabular-nums">
            {project.index}
          </span>
          <div>
            <h4 dir="ltr" className="text-end text-[clamp(1.05rem,2.8vh,1.75rem)] leading-tight font-bold">
              {project.name}
            </h4>
            <p className="text-xs text-muted-foreground">{project.categoryFa}</p>
          </div>
        </div>
        <span dir="ltr" className="shrink-0 text-sm text-primary-text tabular-nums">
          {project.year ? `-${project.year}-` : ""}
        </span>
      </header>
    </Rise>
  );
}

function ProjectBlock({ project }: { project: Project }) {
  const mid = (project.layout.length - 1) / 2;
  return (
    <article className="flex shrink-0 flex-col justify-center gap-[2.4vh]">
      <ProjectHeader project={project} />
      <Link
        to="/"
        search={{ project: project.slug }}
        resetScroll={false}
        data-cursor="view"
        aria-label={`مشاهده‌ی پروژه‌ی ${project.nameFa}`}
        className="group flex items-start gap-[var(--g)]"
      >
        {project.layout.map((column, ci) => (
          <Parallax key={ci} amount={(ci - mid) * 22}>
            <Unveil delay={ci * 0.12}>
              <div
                className="flex flex-col gap-[var(--g)]"
                style={project.stagger && ci % 2 === 1 ? { marginTop: "3vh" } : undefined}
              >
                {column.map((i) => {
                  const s = project.shots[i];
                  return s ? <Art key={i} shot={s} rows={column.length} /> : null;
                })}
              </div>
            </Unveil>
          </Parallax>
        ))}
      </Link>
      <Rise delay={0.15}>
        <p className="flex items-center gap-2 text-xs text-muted-foreground">
          <span>{project.nameFa}</span>
          <span className="h-px w-8 bg-border" />
          <span className="flex items-center gap-1 text-primary-text">
            مشاهده‌ی پروژه <ArrowLeft className="size-3" />
          </span>
        </p>
      </Rise>
    </article>
  );
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className={sectionClass}>
      <div className="flex w-[84vw] shrink-0 flex-col justify-center gap-[3vh] sm:w-[40vw]">
        <Rise>
          <p className="text-xs tracking-[0.25em] text-primary-text uppercase" dir="ltr">
            About — 00
          </p>
        </Rise>
        <div className="flex items-end gap-5">
          <Unveil className="shrink-0">
            <img
              src={profile.portrait}
              width={482}
              height={482}
              alt={`پرتره‌ی ${profile.nameFa}`}
              loading="lazy"
              decoding="async"
              className="aspect-square h-[18vh] w-auto object-cover grayscale transition duration-700 hover:grayscale-0 sm:h-[24vh]"
            />
          </Unveil>
          <h2 id="about-title" className="text-[clamp(1.8rem,5.5vh,3.6rem)] leading-[1.25] font-extrabold">
            <MaskLine>درباره‌ی</MaskLine>
            <MaskLine delay={0.1}>من</MaskLine>
          </h2>
        </div>
        <Rise delay={0.1}>
          <p className="text-[clamp(0.82rem,2vh,1.1rem)] leading-[2.05] text-muted-foreground">{profile.bio}</p>
        </Rise>
      </div>

      <div className="flex w-[84vw] shrink-0 flex-col justify-center gap-[4.5vh] sm:w-[38vw]">
        {timeline.map((group, gi) => (
          <div key={group.title}>
            <Rise delay={gi * 0.08}>
              <div className="flex items-baseline justify-between">
                <h3 className="text-[clamp(1.1rem,3vh,1.6rem)] font-bold">{group.title}</h3>
                <span dir="ltr" className="text-xs tracking-[0.2em] text-muted-foreground uppercase">
                  {group.titleEn}
                </span>
              </div>
            </Rise>
            <motion.div
              className="mt-[1.2vh] h-px origin-right bg-foreground/40"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: gi * 0.1, ease: [0.22, 1, 0.36, 1] }}
            />
            <ul className="mt-[1.6vh] space-y-[1.2vh]">
              {group.items.map((item, i) => (
                <li key={i}>
                  <Rise delay={0.1 + i * 0.08} className="grid grid-cols-[auto_minmax(0,1fr)] gap-5">
                    <span className="text-[clamp(0.85rem,2vh,1.05rem)] text-primary-text tabular-nums">{item.year}</span>
                    <span className="text-[clamp(0.85rem,2vh,1.05rem)] leading-relaxed">{item.text}</span>
                  </Rise>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Graphic() {
  const { scrollToId } = useSiteScroll();
  return (
    <section id="graphic" aria-labelledby="graphic-title" className={sectionClass}>
      <div className="flex w-[84vw] shrink-0 flex-col justify-center gap-[4vh] sm:w-[52vw]">
        <Rise>
          <p className="text-xs tracking-[0.25em] text-primary-text uppercase" dir="ltr">
            Graphic Design — {graphicProjects.length} Projects
          </p>
        </Rise>
        <Parallax amount={-60}>
          <h2 id="graphic-title" className={giant}>
            <MaskLine>طراحی</MaskLine>
            <MaskLine delay={0.12}>گرافیک</MaskLine>
          </h2>
        </Parallax>
        <ul className="grid grid-cols-2 gap-x-8 gap-y-[1.2vh] sm:grid-cols-3">
          {categories.map((c, i) => (
            <li key={c.id}>
              <Rise delay={0.2 + i * 0.05}>
                <button
                  type="button"
                  onClick={() => scrollToId(`cat-${c.id}`)}
                  className="group flex items-baseline gap-2 text-start text-[clamp(0.8rem,1.9vh,1rem)] text-muted-foreground transition-colors hover:text-foreground"
                >
                  <span dir="ltr" className="text-primary-text tabular-nums">
                    {c.number}
                  </span>
                  <span>{c.titleFa}</span>
                </button>
              </Rise>
            </li>
          ))}
        </ul>
      </div>

      {categories.map((c) => (
        <div key={c.id} id={`cat-${c.id}`} className="flex h-full shrink-0 items-center gap-[9vw] sm:gap-[6vw]">
          <div className="flex w-[60vw] shrink-0 flex-col justify-center sm:w-[19vw]">
            <MaskLine>
              <span
                dir="ltr"
                className="block text-end text-[clamp(5rem,26vh,16rem)] leading-none font-light text-muted-foreground/40 tabular-nums"
              >
                {c.number}
              </span>
            </MaskLine>
            <Rise delay={0.1}>
              <h3 className="mt-[1vh] text-[clamp(1.3rem,3.8vh,2.4rem)] leading-tight font-extrabold">{c.titleFa}</h3>
              <p dir="ltr" className="mt-2 text-end text-xs tracking-[0.2em] text-primary-text uppercase">
                {c.titleEn}
              </p>
              <p className="mt-[1.5vh] text-xs text-muted-foreground">
                {toFa(c.projects.length)} پروژه
              </p>
            </Rise>
          </div>
          {c.projects.map((p) => (
            <ProjectBlock key={p.slug} project={p} />
          ))}
        </div>
      ))}
    </section>
  );
}

function MotionCard({ project }: { project: Project }) {
  const cover = project.shots[0];
  if (!cover) return null;
  return (
    <article className="flex shrink-0 flex-col justify-center gap-[2.4vh]">
      <ProjectHeader project={project} />
      <Link
        to="/"
        search={{ project: project.slug }}
        resetScroll={false}
        data-cursor="play"
        aria-label={`پخش و جزئیات ${project.nameFa}`}
        className="group relative block"
      >
        <Unveil>
          <Art shot={cover} rows={1} />
        </Unveil>
        <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="flex size-16 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform duration-500 group-hover:scale-125">
            <Play className="size-6 fill-current" />
          </span>
        </span>
      </Link>
      <Rise delay={0.15}>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-muted-foreground">
          <span className="text-sm text-foreground">{project.nameFa}</span>
          {project.details?.map((d) => (
            <span key={d.label}>
              {d.label}: <span className="text-foreground">{d.value}</span>
            </span>
          ))}
        </div>
      </Rise>
    </article>
  );
}

export function MotionWork() {
  return (
    <section id="motion" aria-labelledby="motion-title" className={sectionClass}>
      <div className="flex w-[84vw] shrink-0 flex-col justify-center gap-[4vh] sm:w-[48vw]">
        <Rise>
          <p className="text-xs tracking-[0.25em] text-primary-text uppercase" dir="ltr">
            Motion Design — {motionProjects.length} Projects
          </p>
        </Rise>
        <Parallax amount={-60}>
          <h2 id="motion-title" className={giant}>
            <MaskLine>موشن</MaskLine>
            <MaskLine delay={0.12}>دیزاین</MaskLine>
          </h2>
        </Parallax>
        <Rise delay={0.2}>
          <p className="max-w-md text-[clamp(0.85rem,2vh,1.05rem)] leading-loose text-muted-foreground">
            لوگوموشن، موشن کمپین و معرفی رویداد. روی هر پروژه بزنید تا جزئیاتش را ببینید.
          </p>
        </Rise>
      </div>
      {motionProjects.map((p) => (
        <MotionCard key={p.slug} project={p} />
      ))}
    </section>
  );
}

export function Contact() {
  const { scrollToId } = useSiteScroll();
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative flex h-full w-screen shrink-0 flex-col justify-between px-[7vw] pt-20 pb-5 sm:px-[6vw] sm:pt-24"
    >
      <div className="flex flex-1 flex-col justify-center gap-[3.5vh]">
        <Rise>
          <p dir="ltr" className="text-end text-xs tracking-[0.25em] text-primary-text uppercase">
            Have an idea? Let&apos;s create something.
          </p>
        </Rise>
        <h2
          id="contact-title"
          className="text-[clamp(1.9rem,6.4vw,6.4rem)] leading-[1.3] font-extrabold tracking-tight"
        >
          <MaskLine>ایده‌ای برای خلق یک</MaskLine>
          <MaskLine delay={0.12}>تجربه بصری متفاوت دارید؟</MaskLine>
        </h2>
        <Rise delay={0.2}>
          <p className="max-w-xl text-[clamp(0.85rem,2vh,1.1rem)] leading-loose text-muted-foreground">
            برای شروع همکاری یا گفت‌وگو درباره پروژه‌های جدید، از طریق راه‌های ارتباطی زیر با من در تماس باشید.
          </p>
        </Rise>
        <Rise delay={0.3} className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-10">
          <a
            href={profile.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex w-fit items-center gap-3 rounded-full bg-primary px-7 py-4 text-base font-bold text-primary-foreground transition-transform duration-300 hover:scale-105 sm:text-lg"
          >
            <Send className="size-5 transition-transform duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1" />
            پیام در تلگرام
          </a>
          <a
            href={profile.phoneHref}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground sm:text-base"
          >
            <Phone className="size-4 text-primary-text" />
            <span dir="ltr" className="tabular-nums">
              {profile.phoneLabel}
            </span>
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground sm:text-base"
          >
            <Mail className="size-4 text-primary-text" />
            <span dir="ltr">{profile.email}</span>
          </a>
        </Rise>
      </div>
      <footer className="flex items-center justify-between border-t border-border pt-4 text-xs text-muted-foreground">
        <span dir="ltr">{profile.nameEn} — 2026</span>
        <button type="button" onClick={() => scrollToId("hero")} className="transition-colors hover:text-foreground">
          بازگشت به ابتدا
        </button>
      </footer>
    </section>
  );
}
