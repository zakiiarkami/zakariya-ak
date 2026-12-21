// Languages of the site and every interface string. Persian is the default; English and
// Swedish are chosen with ?lang=en or ?lang=sv so a link keeps working on any static host.

export const langs = ["fa", "en", "sv"] as const;
export type Lang = (typeof langs)[number];
/** One piece of text in every language of the site. */
export type L = Record<Lang, string>;

export const l = (fa: string, en: string, sv: string): L => ({ fa, en, sv });

export function resolveLang(raw: string | undefined): Lang {
  return raw === "en" || raw === "sv" ? raw : "fa";
}

export const langNames: L = { fa: "فارسی", en: "English", sv: "Svenska" };

const faDigits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
export function toFa(value: string | number): string {
  return String(value).replace(/\d/g, (d) => faDigits[Number(d)] ?? d);
}

const fa = {
  meta: {
    title: "زکریا اکرمی — طراح گرافیک و موشن‌دیزاینر",
    description:
      "پورتفولیوی زکریا اکرمی: هویت بصری، کاور پادکست، پوستر، گرافیک نمایشگاهی، کاتالوگ و موشن دیزاین.",
  },
  nav: { about: "درباره", graphic: "گرافیک", motion: "موشن", contact: "تماس" },
  navAria: "بخش‌های سایت",
  toStartAria: "بازگشت به ابتدای سایت",
  themeAria: "تغییر حالت روشن و تیره",
  langAria: "تغییر زبان",
  heroAria: "معرفی",
  portfolio: "پورتفولیو — ۲۰۲۶",
  viewWork: "مشاهده آثار",
  startProject: "شروع همکاری",
  scroll: "اسکرول کنید",
  aboutLines: ["درباره‌ی", "من"],
  portraitAlt: "پرتره‌ی زکریا اکرمی",
  graphicLines: ["طراحی", "گرافیک"],
  motionLines: ["موشن", "دیزاین"],
  projects: "پروژه",
  viewProject: "مشاهده‌ی پروژه",
  caseStudy: "کیس‌استادی",
  motionBlurb: "لوگوموشن، موشن کمپین و معرفی رویداد. روی هر پروژه بزنید تا جزئیاتش را ببینید.",
  play: "پخش",
  view: "مشاهده",
  contactLines: ["ایده‌ای برای خلق یک", "تجربه بصری متفاوت دارید؟"],
  contactBlurb:
    "برای شروع همکاری یا گفت‌وگو درباره پروژه‌های جدید، از طریق راه‌های ارتباطی زیر با من در تماس باشید.",
  telegram: "پیام در تلگرام",
  resume: "دانلود رزومه",
  backToStart: "بازگشت به ابتدا",
  close: "بستن",
  closeAria: "بستن پروژه",
  kindGraphic: "طراحی گرافیک",
  kindMotion: "موشن دیزاین",
  category: "دسته",
  year: "سال",
  client: "کارفرما",
  role: "نقش من",
  scope: "دامنه‌ی کار",
  palette: "پالت رنگ",
  stillNote: "این یک نما از موشن است؛ ویدیوی کامل به‌زودی همین‌جا قرار می‌گیرد.",
  prev: "پروژه‌ی قبلی",
  next: "پروژه‌ی بعدی",
  othersAria: "پروژه‌های دیگر",
  selectedWork: "نمونه‌کارهای منتخب",
  contact: "تماس",
};

export type Ui = typeof fa;

const en: Ui = {
  meta: {
    title: "Zakariya Akrami — Graphic & Motion Designer",
    description:
      "Portfolio of Zakariya Akrami: visual identity, podcast covers, posters, exhibition graphics, catalogs and motion design.",
  },
  nav: { about: "About", graphic: "Graphic", motion: "Motion", contact: "Contact" },
  navAria: "Site sections",
  toStartAria: "Back to the start",
  themeAria: "Switch between light and dark",
  langAria: "Change language",
  heroAria: "Introduction",
  portfolio: "Portfolio — 2026",
  viewWork: "View work",
  startProject: "Start a project",
  scroll: "Scroll",
  aboutLines: ["About", "me"],
  portraitAlt: "Portrait of Zakariya Akrami",
  graphicLines: ["Graphic", "Design"],
  motionLines: ["Motion", "Design"],
  projects: "projects",
  viewProject: "View project",
  caseStudy: "Case study",
  motionBlurb: "Logo motion, campaign motion and event titles. Open a project to see its details.",
  play: "Play",
  view: "View",
  contactLines: ["Have an idea for a", "different visual experience?"],
  contactBlurb:
    "To start working together or talk about a new project, reach me through any of the channels below.",
  telegram: "Message on Telegram",
  resume: "Download résumé",
  backToStart: "Back to start",
  close: "Close",
  closeAria: "Close project",
  kindGraphic: "Graphic design",
  kindMotion: "Motion design",
  category: "Category",
  year: "Year",
  client: "Client",
  role: "My role",
  scope: "Scope",
  palette: "Colour palette",
  stillNote: "This is a still from the motion piece; the full video will be added here soon.",
  prev: "Previous project",
  next: "Next project",
  othersAria: "Other projects",
  selectedWork: "Selected work",
  contact: "Contact",
};

const sv: Ui = {
  meta: {
    title: "Zakariya Akrami — Grafisk formgivare & motion designer",
    description:
      "Portfolio för Zakariya Akrami: visuell identitet, poddomslag, affischer, mässgrafik, kataloger och motion design.",
  },
  nav: { about: "Om", graphic: "Grafik", motion: "Motion", contact: "Kontakt" },
  navAria: "Sidans avsnitt",
  toStartAria: "Tillbaka till början",
  themeAria: "Växla mellan ljust och mörkt läge",
  langAria: "Byt språk",
  heroAria: "Introduktion",
  portfolio: "Portfolio — 2026",
  viewWork: "Se arbeten",
  startProject: "Starta ett projekt",
  scroll: "Scrolla",
  aboutLines: ["Om", "mig"],
  portraitAlt: "Porträtt av Zakariya Akrami",
  graphicLines: ["Grafisk", "design"],
  motionLines: ["Motion", "design"],
  projects: "projekt",
  viewProject: "Se projektet",
  caseStudy: "Fallstudie",
  motionBlurb: "Logoanimation, kampanjfilm och eventgrafik. Öppna ett projekt för att se detaljerna.",
  play: "Spela",
  view: "Visa",
  contactLines: ["Har du en idé till en", "annorlunda visuell upplevelse?"],
  contactBlurb:
    "Vill du inleda ett samarbete eller prata om ett nytt projekt? Hör av dig via någon av kanalerna nedan.",
  telegram: "Skriv på Telegram",
  resume: "Ladda ner CV",
  backToStart: "Till början",
  close: "Stäng",
  closeAria: "Stäng projektet",
  kindGraphic: "Grafisk design",
  kindMotion: "Motion design",
  category: "Kategori",
  year: "År",
  client: "Kund",
  role: "Min roll",
  scope: "Omfattning",
  palette: "Färgpalett",
  stillNote: "Det här är en stillbild ur filmen; hela videon läggs upp här inom kort.",
  prev: "Föregående projekt",
  next: "Nästa projekt",
  othersAria: "Andra projekt",
  selectedWork: "Utvalda arbeten",
  contact: "Kontakt",
};

export const ui: Record<Lang, Ui> = { fa, en, sv };
