import { motion } from "motion/react";
import { Moon, Sun } from "lucide-react";
import { useState } from "react";
import { useScrollFrame, useSiteScroll } from "./scroll";

export const sections = [
  { id: "about", label: "درباره" },
  { id: "graphic", label: "گرافیک" },
  { id: "motion", label: "موشن" },
  { id: "contact", label: "تماس" },
];

function toggleTheme() {
  const root = document.documentElement;
  root.classList.add("theme-switching");
  const dark = root.classList.toggle("dark");
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch {
    // Storage can be blocked; the choice then lasts for this visit only.
  }
  window.setTimeout(() => root.classList.remove("theme-switching"), 500);
}

export function Header() {
  const { progress, scrollToId } = useSiteScroll();
  const [active, setActive] = useState("");

  useScrollFrame(() => {
    const mid = window.innerWidth / 2;
    let current = "";
    for (const s of sections) {
      const r = document.getElementById(s.id)?.getBoundingClientRect();
      if (r && r.left <= mid && r.right >= mid) current = s.id;
    }
    setActive((prev) => (prev === current ? prev : current));
  });

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-border bg-background/70 backdrop-blur-md">
      <motion.div
        className="absolute inset-x-0 top-0 h-[2px] origin-right bg-primary"
        style={{ scaleX: progress }}
      />
      <div className="grid h-14 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 px-4 sm:h-16 sm:px-8">
        <button
          type="button"
          onClick={() => scrollToId("hero")}
          className="text-lg font-extrabold tracking-tight"
          aria-label="بازگشت به ابتدای سایت"
        >
          <span dir="ltr">ZA</span>
        </button>
        <nav aria-label="بخش‌های سایت" className="flex min-w-0 items-center justify-center gap-4 sm:gap-9">
          {sections.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => scrollToId(s.id)}
              aria-current={active === s.id ? "true" : undefined}
              className={`relative py-2 text-xs transition-colors sm:text-sm ${
                active === s.id ? "text-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {s.label}
              {active === s.id && (
                <motion.span
                  layoutId="nav-dot"
                  className="absolute inset-x-0 -bottom-0.5 mx-auto size-1.5 rounded-full bg-primary-text"
                />
              )}
            </button>
          ))}
        </nav>
        <button
          type="button"
          onClick={toggleTheme}
          aria-label="تغییر حالت روشن و تیره"
          className="flex size-9 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-primary-text hover:text-primary-text"
        >
          <Sun className="hidden size-4 dark:block" />
          <Moon className="size-4 dark:hidden" />
        </button>
      </div>
    </header>
  );
}
