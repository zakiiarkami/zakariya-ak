// Single source of truth for the portfolio content. Add a project by adding an
// entry here and dropping its images in public/work/.

export type Shot = { src: string; sm?: string; w: number; h: number; alt: string };

export type Project = {
  slug: string;
  kind: "graphic" | "motion";
  index: string;
  name: string;
  nameFa: string;
  year: string | null;
  category: string;
  categoryFa: string;
  description: string;
  shots: Shot[];
  /** Columns of shot indexes; a column with several indexes stacks them. */
  layout: number[][];
  stagger?: boolean;
  /** Motion only: path of the video file under public/, once it exists. */
  video?: string;
  details?: { label: string; value: string }[];
};

export type Category = {
  id: string;
  number: string;
  titleFa: string;
  titleEn: string;
  projects: Project[];
};

function shot(slug: string, n: number, w: number, h: number, alt: string, sm = false): Shot {
  const base = `${import.meta.env.BASE_URL}work/${slug}-${n}`;
  return sm ? { src: `${base}.webp`, sm: `${base}-sm.webp`, w, h, alt } : { src: `${base}.webp`, w, h, alt };
}

export const profile = {
  nameFa: "زکریا اکرمی",
  nameEn: "Zakariya Akrami",
  roleFa: "طراح گرافیک و موشن‌دیزاینر",
  roleEn: "Graphic & Motion Designer",
  born: "متولد ۱۳۸۴",
  portrait: `${import.meta.env.BASE_URL}work/portrait.webp`,
  bio: "طراح گرافیک و موشن‌دیزاینر با تمرکز بر خلق هویت بصری، تایپوگرافی و روایت‌گری دیجیتال. با سابقه فعالیت حرفه‌ای از سال ۱۴۰۲، سابقه تهیه و تدوین پادکست پرمخاطب «مونامی» با بیش از ۱۵۰ هزار شنونده و همکاری در اجرای پروژه‌های بصری در «مسد استودیو»، بر پیوند میان منطق مفهومی و اجرای دقیق بصری تمرکز دارم. هدف من تبدیل ایده‌های استراتژیک برندها به تجربه‌های بصری ماندگار، مینیمال و اثرگذار است.",
  telegram: "https://t.me/zakariyaakrami",
  telegramHandle: "@zakariyaakrami",
  phoneHref: "tel:+989921390568",
  phoneLabel: "+98 992 139 0568",
  email: "Zakariyaakrami8@gmail.com",
};

export const timeline = [
  {
    title: "تحصیلات",
    titleEn: "Education",
    items: [{ year: "۱۴۰۵", text: "کارشناسی پیوسته گرافیک" }],
  },
  {
    title: "تجربیات کاری",
    titleEn: "Experience",
    items: [
      { year: "۱۴۰۵", text: "گرافیک دیزاینر و موشن دیزاینر — استودیو مسد" },
      { year: "۱۴۰۴", text: "گرافیک دیزاینر و موشن دیزاینر — فریلنس، همکاری با شرکت تابلوما و بتیس" },
      { year: "۱۴۰۳", text: "گرافیک دیزاینر — آژانس مارکتینگ فیبونا" },
    ],
  },
  {
    title: "نمایشگاه‌ها",
    titleEn: "Exhibitions",
    items: [
      { year: "۱۴۰۴", text: "نمایشگاه رازی — شرکت تابلوما" },
      { year: "۱۴۰۴", text: "نمایشگاه بین‌المللی ایران اکسپو — شرکت بتیس" },
    ],
  },
];

const identityLayout = [[0], [1, 2], [3]];

export const categories: Category[] = [
  {
    id: "identity",
    number: "01",
    titleFa: "هویت بصری",
    titleEn: "Visual Identity",
    projects: [
      {
        slug: "medipay",
        kind: "graphic",
        index: "01",
        name: "MediPay",
        nameFa: "مدی‌پی",
        year: "2024",
        category: "Visual Identity",
        categoryFa: "هویت بصری",
        description:
          "طراحی نشان و هویت بصری پلتفرم فین‌تک سلامت مدی‌پی با تمرکز بر فرم‌های هندسی ماژولار.",
        shots: [
          shot("medipay", 1, 1479, 727, "نشان و لوگوتایپ فارسی مدی‌پی", true),
          shot("medipay", 2, 716, 445, "آیکون اپلیکیشن مدی‌پی روی گوشی", true),
          shot("medipay", 3, 716, 444, "نشان مدی‌پی در نوار مرورگر", true),
          shot("medipay", 4, 723, 910, "پوستر معرفی مدی‌پی", true),
        ],
        layout: identityLayout,
      },
      {
        slug: "darazar",
        kind: "graphic",
        index: "02",
        name: "Darazar",
        nameFa: "دارازر",
        year: "2026",
        category: "Visual Identity",
        categoryFa: "هویت بصری",
        description:
          "طراحی هویت بصری، ست اداری و بسته‌بندی مینیمال برند طلای دارازر با ترکیب رنگ آبی کبالت و طلایی.",
        shots: [
          shot("darazar", 1, 1479, 728, "صفحات هویت بصری دارازر", true),
          shot("darazar", 2, 715, 445, "صفحه‌ی برند دارازر روی لپ‌تاپ", true),
          shot("darazar", 3, 715, 444, "اقلام چاپی دارازر", true),
          shot("darazar", 4, 723, 910, "ست اداری دارازر", true),
        ],
        layout: identityLayout,
      },
      {
        slug: "saar",
        kind: "graphic",
        index: "03",
        name: "Saar Studio",
        nameFa: "استودیو سار",
        year: "2026",
        category: "Visual Identity",
        categoryFa: "هویت بصری",
        description:
          "طراحی نشان و سیستم هویت بصری استودیو طراحی سار با الهام از ساختار پیکسلی و تایپوگرافی دوزبانه.",
        shots: [
          shot("saar", 1, 1480, 728, "نشان استودیو طراحی سار", true),
          shot("saar", 2, 715, 444, "کارت‌های استودیو سار", true),
          shot("saar", 3, 715, 444, "نشان سار روی دیوار استودیو", true),
          shot("saar", 4, 724, 910, "آیکون سه‌بعدی پرنده‌ی سار", true),
        ],
        layout: identityLayout,
      },
    ],
  },
  {
    id: "podcast",
    number: "02",
    titleFa: "طراحی کاور پادکست",
    titleEn: "Podcast Cover",
    projects: [
      {
        slug: "monami",
        kind: "graphic",
        index: "04",
        name: "Monami Podcast",
        nameFa: "پادکست مونامی",
        year: "2025",
        category: "Podcast Cover",
        categoryFa: "کاور پادکست",
        description:
          "مجموعه کاور اپیزودهای پادکست مونامی با بیش از ۱۵۰ هزار شنونده؛ یک سیستم تصویری ثابت که برای هر اپیزود با تصویرسازی همان برند روایت می‌شود.",
        shots: [
          shot("monami", 1, 670, 671, "کاور اپیزود ۱۷ مونامی، نشر پنگوئن"),
          shot("monami", 2, 326, 326, "کاور اپیزود ۰۳ مونامی، مرسدس بنز"),
          shot("monami", 3, 326, 326, "کاور اپیزود ۰۶ مونامی، کریستین دیور"),
          shot("monami", 4, 326, 326, "کاور اپیزود ۱۱ مونامی، ویزا"),
          shot("monami", 5, 326, 326, "کاور اپیزود ۲۲ مونامی، لوفت‌هانزا"),
        ],
        layout: [[0], [1, 3], [2, 4]],
        details: [{ label: "مخاطب", value: "+۱۵۰ هزار شنونده" }],
      },
    ],
  },
  {
    id: "social",
    number: "03",
    titleFa: "هویت بصری سوشال مدیا",
    titleEn: "Social Media Visual Identity",
    projects: [
      {
        slug: "vanguard-social",
        kind: "graphic",
        index: "05",
        name: "Vanguard Showroom",
        nameFa: "شوروم ونگارد",
        year: "2025",
        category: "Social Media Visual Identity",
        categoryFa: "هویت بصری سوشال مدیا",
        description:
          "سیستم بصری صفحه‌ی اینستاگرام شوروم ونگارد تاور؛ قاب سرمه‌ای ثابت، عکس‌های گالری و تایپوگرافی یکدست در همه‌ی پست‌ها.",
        shots: [1, 2, 3, 4, 5, 6, 7, 8].map((n) =>
          shot("vanguard-social", n, 228, 408, `پست شماره‌ی ${n} شوروم ونگارد`),
        ),
        layout: [
          [0, 4],
          [1, 5],
          [2, 6],
          [3, 7],
        ],
        stagger: true,
      },
    ],
  },
  {
    id: "poster",
    number: "04",
    titleFa: "طراحی پوستر",
    titleEn: "Poster & Typography",
    projects: [
      {
        slug: "tabloma",
        kind: "graphic",
        index: "06",
        name: "Tabloma",
        nameFa: "تابلوما",
        year: "2024",
        category: "Poster & Typography Design",
        categoryFa: "پوستر و تایپوگرافی",
        description:
          "پوستر و تایپوگرافی شرکت مهندسی تابلوما؛ «جریان مهندسی پایدار» با خوشنویسی فارسی و شبکه‌ای از پروژه‌ها روی نقشه‌ی ایران.",
        shots: [
          shot("tabloma", 1, 635, 774, "پوستر تابلوما با نقشه‌ی ایران"),
          shot("tabloma", 2, 484, 770, "پوستر تایپوگرافی تابلوما"),
        ],
        layout: [[0], [1]],
        stagger: true,
      },
    ],
  },
  {
    id: "exhibition",
    number: "05",
    titleFa: "غرفه و گرافیک نمایشگاهی",
    titleEn: "Exhibition Graphics",
    projects: [
      {
        slug: "lifasa",
        kind: "graphic",
        index: "07",
        name: "Lifasa",
        nameFa: "لیفاسا",
        year: "2025",
        category: "Exhibition Banner Design",
        categoryFa: "گرافیک نمایشگاهی",
        description:
          "طراحی بنرهای غرفه‌ی لیفاسا صنعت، نماینده‌ی انحصاری Lifasa و Circutor در ایران، برای نمایشگاه سال ۲۰۲۵ تهران.",
        shots: [
          shot("lifasa", 1, 906, 422, "بنر اصلی غرفه‌ی لیفاسا", true),
          shot("lifasa", 2, 315, 423, "بنر ستونی غرفه‌ی لیفاسا"),
          shot("lifasa", 3, 1248, 327, "بنر محصولات لیفاسا", true),
        ],
        layout: [[0, 2], [1]],
      },
      {
        slug: "betiss",
        kind: "graphic",
        index: "08",
        name: "Betiss",
        nameFa: "بتیس",
        year: "2025",
        category: "Exhibition Banner Design",
        categoryFa: "گرافیک نمایشگاهی",
        description:
          "طراحی بنر نمایشگاهی بتیس، شرکت دانش‌بنیان تولیدکننده‌ی درب‌های اتوماتیک.",
        shots: [shot("betiss", 1, 1167, 786, "بنر نمایشگاهی بتیس", true)],
        layout: [[0]],
      },
    ],
  },
  {
    id: "catalog",
    number: "06",
    titleFa: "طراحی کاتالوگ",
    titleEn: "Catalog Design",
    projects: [
      {
        slug: "vanguard-catalog",
        kind: "graphic",
        index: "09",
        name: "Vanguard Showroom",
        nameFa: "کاتالوگ ونگارد",
        year: "2025",
        category: "Catalog Design",
        categoryFa: "کاتالوگ",
        description:
          "طراحی بروشور سه‌لت ونگارد تاور برای معرفی خدمات، دسته‌بندی محصولات و چشم‌انداز ۲۰۳۰ شرکت در بازار خلیج فارس.",
        shots: [
          shot("vanguard-catalog", 1, 1054, 371, "روی بروشور ونگارد", true),
          shot("vanguard-catalog", 2, 1054, 371, "داخل بروشور ونگارد", true),
        ],
        layout: [[0, 1]],
      },
      {
        slug: "gasso",
        kind: "graphic",
        index: "10",
        name: "Gasso",
        nameFa: "گازسو",
        year: "2025",
        category: "Industrial Catalog Design",
        categoryFa: "کاتالوگ صنعتی",
        description: "طراحی کاتالوگ تجهیزات آشپزخانه صنعتی.",
        shots: [shot("gasso", 1, 1105, 780, "جلد کاتالوگ گازسو", true)],
        layout: [[0]],
      },
    ],
  },
];

export const motionProjects: Project[] = [
  {
    slug: "malisara",
    kind: "motion",
    index: "01",
    name: "Malisara",
    nameFa: "لوگوموشن مالی‌سرا",
    year: null,
    category: "Logo Motion",
    categoryFa: "لوگوموشن",
    description:
      "متحرک‌سازی نشان مالی‌سرا؛ شکل‌گیری فرم نشان و نشستن لوگوتایپ فارسی کنار آن.",
    shots: [shot("malisara", 1, 1360, 765, "نمایی از لوگوموشن مالی‌سرا", true)],
    layout: [[0]],
    details: [
      { label: "نوع کار", value: "لوگوموشن" },
      { label: "قالب", value: "افقی ۱۶:۹" },
    ],
  },
  {
    slug: "basalam-yalda",
    kind: "motion",
    index: "02",
    name: "Basalam Yalda",
    nameFa: "گردونه‌ی یلدای باسلام",
    year: null,
    category: "Campaign Motion",
    categoryFa: "موشن کمپین",
    description:
      "موشن کمپین یلدای باسلام با شعار «یه قاچ ببر، جایزه ببر»؛ گردونه‌ی جایزه‌ای که از قاچ‌های هندوانه ساخته شده است.",
    shots: [shot("basalam-yalda", 1, 602, 1077, "نمایی از موشن گردونه‌ی یلدای باسلام")],
    layout: [[0]],
    details: [
      { label: "نوع کار", value: "موشن کمپین" },
      { label: "قالب", value: "عمودی ۹:۱۶" },
    ],
  },
  {
    slug: "olympic-games",
    kind: "motion",
    index: "03",
    name: "Student Olympic of Intellectual Games",
    nameFa: "المپیک بازی‌های فکری دانشجویان",
    year: "2025",
    category: "Event Motion",
    categoryFa: "موشن رویداد",
    description:
      "موشن معرفی دومین المپیک بازی‌های فکری دانشجویان ایران؛ تایپوگرافی سه‌بعدی و بلوک‌های بازی روی یک شبکه‌ی نقشه‌کشی.",
    shots: [shot("olympic-games", 1, 1511, 850, "نمایی از موشن المپیک بازی‌های فکری دانشجویان", true)],
    layout: [[0]],
    details: [
      { label: "نوع کار", value: "موشن رویداد" },
      { label: "قالب", value: "افقی ۱۶:۹" },
    ],
  },
];

export const graphicProjects: Project[] = categories.flatMap((c) => c.projects);
export const allProjects: Project[] = [...graphicProjects, ...motionProjects];

export function findProject(slug: string | undefined): Project | undefined {
  return slug ? allProjects.find((p) => p.slug === slug) : undefined;
}

const faDigits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
export function toFa(value: string | number): string {
  return String(value).replace(/\d/g, (d) => faDigits[Number(d)] ?? d);
}
