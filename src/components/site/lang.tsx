import { createContext, useContext, useEffect, useMemo, type ReactNode } from "react";
import { toFa, ui, type L, type Lang, type Ui } from "@/data/i18n";

type LangApi = {
  lang: Lang;
  rtl: boolean;
  dir: "rtl" | "ltr";
  ui: Ui;
  /** Picks the current language out of a translated text. */
  t: (text: L) => string;
  /** Digits in the current language's numerals. */
  num: (value: string | number) => string;
  /** Search params for a link on the page that keeps the language. */
  search: (project?: string) => { lang?: string; project?: string };
  /** Alignment for Latin text set left-to-right: always the page's leading side's opposite in Persian. */
  latinSide: string;
};

const LangContext = createContext<LangApi | null>(null);

export function useLang(): LangApi {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used inside LangProvider");
  return ctx;
}

export function LangProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  const api = useMemo<LangApi>(() => {
    const rtl = lang === "fa";
    return {
      lang,
      rtl,
      dir: rtl ? "rtl" : "ltr",
      ui: ui[lang],
      t: (text) => text[lang],
      num: (value) => (rtl ? toFa(value) : String(value)),
      search: (project) => ({ ...(rtl ? {} : { lang }), ...(project ? { project } : {}) }),
      latinSide: rtl ? "text-right" : "text-left",
    };
  }, [lang]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = api.dir;
  }, [lang, api.dir]);

  return <LangContext.Provider value={api}>{children}</LangContext.Provider>;
}
