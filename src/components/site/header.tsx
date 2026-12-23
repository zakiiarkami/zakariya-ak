import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Moon, Sun } from "lucide-react";
import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { langNames, langs } from "@/data/i18n";
import { useLang } from "./lang";
import { useScrollFrame, useSiteScroll } from "./scroll";

export const sectionIds = ["about", "graphic", "motion", "contact"] as const;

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
  const { lang, rtl, dir, ui } = useLang();
  const [active, setActive] = useState("");

  useScrollFrame(() => {
    const mid = window.innerWidth / 2;
    let current = "";
    for (const id of sectionIds) {
      const r = document.getElementById(id)?.getBoundingClientRect();
      if (r && r.left <= mid && r.right >= mid) current = id;
    }
    setActive((prev) => (prev === current ? prev : current));
  });

  return (
    <header dir={dir} className="fixed inset-x-0 top-0 z-40 border-b border-border bg-background/70 backdrop-blur-md">
      <motion.div
        className={`absolute inset-x-0 top-0 h-[2px] bg-primary ${rtl ? "origin-right" : "origin-left"}`}
        style={{ scaleX: progress }}
      />
      <div className="grid h-14 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 px-3 sm:h-16 sm:gap-3 sm:px-8">
        <button
          type="button"
          onClick={() => scrollToId("hero")}
          className="text-lg font-extrabold tracking-tight"
          aria-label={ui.toStartAria}
        >
          <span dir="ltr">ZA</span>
        </button>
        <nav aria-label={ui.navAria} className="flex min-w-0 items-center justify-center gap-3 sm:gap-9">
          {sectionIds.map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => scrollToId(id)}
              aria-current={active === id ? "true" : undefined}
              className={`relative py-2 text-xs whitespace-nowrap transition-colors sm:text-sm ${
                active === id ? "text-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {ui.nav[id]}
              {active === id && (
                <motion.span
                  layoutId="nav-dot"
                  className="absolute inset-x-0 -bottom-0.5 mx-auto size-1.5 rounded-full bg-primary-text"
                />
              )}
            </button>
          ))}
        </nav>
        <div className="flex items-center gap-1.5 sm:gap-2">
          <DropdownMenu dir={dir}>
            <DropdownMenuTrigger
              aria-label={ui.langAria}
              className="flex h-9 items-center justify-center rounded-full border border-border px-2.5 text-xs font-bold uppercase transition-colors hover:border-primary-text hover:text-primary-text"
            >
              <span dir="ltr">{lang}</span>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" sideOffset={10} className="min-w-36">
              {langs.map((code) => (
                <DropdownMenuItem key={code} asChild>
                  <Link
                    to="/"
                    search={(prev) => ({
                      ...(prev.project ? { project: prev.project } : {}),
                      ...(code === "fa" ? {} : { lang: code }),
                    })}
                    resetScroll={false}
                    lang={code}
                    aria-current={code === lang ? "true" : undefined}
                    className={`flex cursor-pointer justify-between gap-6 px-3 py-2 ${code === lang ? "text-primary-text" : ""}`}
                  >
                    <span>{langNames[code]}</span>
                    <span dir="ltr" className="text-xs text-muted-foreground uppercase">
                      {code}
                    </span>
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={ui.themeAria}
            className="flex size-9 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-primary-text hover:text-primary-text"
          >
            <Sun className="hidden size-4 dark:block" />
            <Moon className="size-4 dark:hidden" />
          </button>
        </div>
      </div>
    </header>
  );
}
