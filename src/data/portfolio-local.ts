// Original portfolio preserved as the offline fallback and case-study/translation supplement.
import { l, type L } from "./i18n";

export { toFa } from "./i18n";

export type Shot = { src: string; sm?: string; w: number; h: number; alt: L; type?: "image" | "video" | "embed"; poster?: string; caption?: L };

/** The longer story of a project: shown instead of the plain gallery when present. */
export type CaseStudy = {
  client: L;
  role: L;
  scope: L[];
  /** Shot indexes shown full width under the title. */
  cover: number[];
  /** Each part of the story, followed by the shots that illustrate it. */
  sections: { title: L; body: L; shots?: number[] }[];
  /** Brand colours as hex values, sampled from the artwork. */
  palette: string[];
};

export type Project = {
  slug: string;
  featured?: boolean;
  categoryId?: string;
  cover?: string;
  kind: "graphic" | "motion";
  index: string;
  /** Brand name in Latin letters, the same in every language. */
  name: string;
  title: L;
  year: string | null;
  category: L;
  description: L;
  shots: Shot[];
  /** Columns of shot indexes; a column with several indexes stacks them. */
  layout: number[][];
  stagger?: boolean;
  /** Motion only: path of the video file under public/, once it exists. */
  video?: string;
  details?: { label: L; value: L }[];
  caseStudy?: CaseStudy;
};

export type Category = {
  id: string;
  number: string;
  title: L;
  projects: Project[];
};

function shot(slug: string, n: number, w: number, h: number, alt: L, sm = false): Shot {
  const base = `${import.meta.env.BASE_URL}work/${slug}-${n}`;
  return sm ? { src: `${base}.webp`, sm: `${base}-sm.webp`, w, h, alt } : { src: `${base}.webp`, w, h, alt };
}

const challenge = l("چالش", "Challenge", "Utmaning");
const approach = l("رویکرد", "Approach", "Tillvägagångssätt");
const outcome = l("نتیجه", "Outcome", "Resultat");

export const profile = {
  name: l("زکریا اکرمی", "Zakariya Akrami", "Zakariya Akrami"),
  nameFa: "زکریا اکرمی",
  nameEn: "Zakariya Akrami",
  role: l("طراح گرافیک و موشن‌دیزاینر", "Graphic & Motion Designer", "Grafisk formgivare & motion designer"),
  roleEn: "Graphic & Motion Designer",
  born: l("متولد ۱۳۸۴", "Born 2005", "Född 2005"),
  portrait: `${import.meta.env.BASE_URL}work/portrait.webp`,
  resume: `${import.meta.env.BASE_URL}resume/zakariya-akrami-cv-2025.pdf`,
  bio: l(
    "طراح گرافیک و موشن‌دیزاینر با تمرکز بر خلق هویت بصری، تایپوگرافی و روایت‌گری دیجیتال. با سابقه فعالیت حرفه‌ای از سال ۱۴۰۲، سابقه تهیه و تدوین پادکست پرمخاطب «مونامی» با بیش از ۱۵۰ هزار شنونده و همکاری در اجرای پروژه‌های بصری در «مسد استودیو»، بر پیوند میان منطق مفهومی و اجرای دقیق بصری تمرکز دارم. هدف من تبدیل ایده‌های استراتژیک برندها به تجربه‌های بصری ماندگار، مینیمال و اثرگذار است.",
    "Graphic and motion designer focused on visual identity, typography and digital storytelling. Working professionally since 2023, I have produced and edited the popular podcast “Monami”, with more than 150,000 listeners, and worked on visual projects at Masad Studio. My focus is the link between conceptual logic and precise visual execution. My goal is to turn brands' strategic ideas into visual experiences that are lasting, minimal and effective.",
    "Grafisk formgivare och motion designer med fokus på visuell identitet, typografi och digitalt berättande. Jag har arbetat professionellt sedan 2023, har producerat och klippt den populära podden ”Monami” med över 150 000 lyssnare och arbetat med visuella projekt på Masad Studio. Mitt fokus ligger på länken mellan konceptuell logik och exakt visuellt utförande. Mitt mål är att förvandla varumärkens strategiska idéer till visuella upplevelser som är bestående, minimalistiska och verkningsfulla.",
  ),
  telegram: "https://t.me/zakariyaakrami",
  telegramHandle: "@zakariyaakrami",
  phoneHref: "tel:+989921390568",
  phoneLabel: "+98 992 139 0568",
  email: "Zakariyaakrami8@gmail.com",
};

export const heroWords: L[] = [
  l("هویت بصری", "Visual identity", "Visuell identitet"),
  l("موشن دیزاین", "Motion design", "Motion design"),
  l("تایپوگرافی", "Typography", "Typografi"),
  l("کاور پادکست", "Podcast covers", "Poddomslag"),
  l("صدا", "Sound", "Ljud"),
  l("کاتالوگ", "Catalogs", "Kataloger"),
  l("گرافیک نمایشگاهی", "Exhibition graphics", "Mässgrafik"),
];

export const timeline: { title: L; titleEn: string; items: { year: L; text: L }[] }[] = [
  {
    title: l("تحصیلات", "Education", "Utbildning"),
    titleEn: "Education",
    items: [
      {
        year: l("۱۴۰۵", "2026", "2026"),
        text: l("کارشناسی پیوسته گرافیک", "Bachelor's degree in Graphic Design", "Kandidatexamen i grafisk design"),
      },
    ],
  },
  {
    title: l("تجربیات کاری", "Experience", "Erfarenhet"),
    titleEn: "Experience",
    items: [
      {
        year: l("۱۴۰۵", "2026", "2026"),
        text: l(
          "گرافیک دیزاینر و موشن دیزاینر — استودیو مسد",
          "Graphic and motion designer — Masad Studio",
          "Grafisk formgivare och motion designer — Masad Studio",
        ),
      },
      {
        year: l("۱۴۰۴", "2025", "2025"),
        text: l(
          "گرافیک دیزاینر و موشن دیزاینر — فریلنس، همکاری با شرکت تابلوما و بتیس",
          "Graphic and motion designer — freelance, working with Tabloma and Betiss",
          "Grafisk formgivare och motion designer — frilans, i samarbete med Tabloma och Betiss",
        ),
      },
      {
        year: l("۱۴۰۳", "2024", "2024"),
        text: l(
          "گرافیک دیزاینر — آژانس مارکتینگ فیبونا",
          "Graphic designer — Fibona marketing agency",
          "Grafisk formgivare — marknadsföringsbyrån Fibona",
        ),
      },
    ],
  },
  {
    title: l("نمایشگاه‌ها", "Exhibitions", "Mässor"),
    titleEn: "Exhibitions",
    items: [
      {
        year: l("۱۴۰۴", "2025", "2025"),
        text: l("نمایشگاه رازی — شرکت تابلوما", "Razi exhibition — Tabloma", "Razi-mässan — Tabloma"),
      },
      {
        year: l("۱۴۰۴", "2025", "2025"),
        text: l(
          "نمایشگاه بین‌المللی ایران اکسپو — شرکت بتیس",
          "Iran Expo international exhibition — Betiss",
          "Internationella mässan Iran Expo — Betiss",
        ),
      },
    ],
  },
];

const identityLayout = [[0], [1, 2], [3]];
const identityCategory = l("هویت بصری", "Visual Identity", "Visuell identitet");
const identityRole = l(
  "طراحی نشان و هویت بصری",
  "Logo and visual identity design",
  "Design av logotyp och visuell identitet",
);

export const categories: Category[] = [
  {
    id: "identity",
    number: "01",
    title: identityCategory,
    projects: [
      {
        slug: "medipay",
        kind: "graphic",
        index: "01",
        name: "MediPay",
        title: l("مدی‌پی", "MediPay", "MediPay"),
        year: "2024",
        category: identityCategory,
        description: l(
          "طراحی نشان و هویت بصری پلتفرم فین‌تک سلامت مدی‌پی با تمرکز بر فرم‌های هندسی ماژولار.",
          "Logo and visual identity for MediPay, a health-fintech platform, built on modular geometric forms.",
          "Logotyp och visuell identitet för MediPay, en fintech-plattform för vården, byggd på modulära geometriska former.",
        ),
        shots: [
          shot("medipay", 1, 1479, 727, l("نشان و لوگوتایپ فارسی مدی‌پی", "MediPay symbol and Persian logotype", "MediPays symbol och persiska logotyp"), true),
          shot("medipay", 2, 716, 445, l("آیکون اپلیکیشن مدی‌پی روی گوشی", "MediPay app icon on a phone", "MediPays appikon på en telefon"), true),
          shot("medipay", 3, 716, 444, l("نشان مدی‌پی در نوار مرورگر", "MediPay symbol in a browser bar", "MediPays symbol i ett webbläsarfält"), true),
          shot("medipay", 4, 723, 910, l("پوستر معرفی مدی‌پی", "MediPay introduction poster", "Presentationsaffisch för MediPay"), true),
        ],
        layout: identityLayout,
        caseStudy: {
          client: l("مدی‌پی — پلتفرم فین‌تک سلامت", "MediPay — health-fintech platform", "MediPay — fintech-plattform för vården"),
          role: identityRole,
          scope: [
            l("نشان و لوگوتایپ فارسی", "Symbol and Persian logotype", "Symbol och persisk logotyp"),
            l("آیکون اپلیکیشن و فاوآیکون", "App icon and favicon", "Appikon och favicon"),
            l("پالت رنگ", "Colour palette", "Färgpalett"),
            l("پوستر معرفی", "Introduction poster", "Presentationsaffisch"),
          ],
          cover: [0],
          sections: [
            {
              title: challenge,
              body: l(
                "مدی‌پی سه ضلع اکوسیستم سلامت را به هم وصل می‌کند: بیماران، کلینیک‌ها و پزشکان، و شریکان مالی مثل بانک و بیمه. نشان باید هم‌زمان حس درمان و حس پرداخت امن را منتقل می‌کرد، بدون این‌که به کلیشه‌ی صلیب پزشکی یا کارت بانکی تکیه کند.",
                "MediPay connects three sides of the healthcare ecosystem: patients, clinics and physicians, and financial partners such as banks and insurers. The mark had to say care and secure payment at once, without leaning on the cliché of a medical cross or a bank card.",
                "MediPay kopplar ihop tre delar av vårdens ekosystem: patienter, kliniker och läkare samt finansiella partner som banker och försäkringsbolag. Symbolen skulle förmedla både omsorg och trygg betalning, utan att luta sig mot klichén med ett sjukvårdskors eller ett bankkort.",
              ),
            },
            {
              title: approach,
              body: l(
                "نشان از چهار ماژول گرد هم‌شکل ساخته شد که مثل حلقه‌های یک زنجیر در هم قفل می‌شوند و در کنار هم یک بعلاوه می‌سازند: اتصال و سلامت در یک فرم. همین ماژول در اندازه‌ی کوچک هم خوانا می‌ماند، پس آیکون اپلیکیشن و نوار مرورگر از خود نشان ساخته شدند. لوگوتایپ فارسی با همان ضخامت و همان گردی انتهای خط‌ها طراحی شد.",
                "The symbol is built from four identical rounded modules that lock together like links of a chain and together draw a plus: connection and health in one form. The module stays legible when small, so the app icon and the browser tab use the symbol itself. The Persian logotype follows the same stroke weight and the same rounded terminals.",
                "Symbolen byggs av fyra identiska rundade moduler som hakar i varandra som länkarna i en kedja och tillsammans bildar ett plus: koppling och hälsa i en och samma form. Modulen är läsbar även i litet format, så appikonen och webbläsarfliken använder själva symbolen. Den persiska logotypen följer samma linjetjocklek och samma rundade avslut.",
              ),
              shots: [1, 2],
            },
            {
              title: outcome,
              body: l(
                "حاصل، هویتی است با یک آبی الکتریک و یک سبز لیمویی که از فضای معمول و سرد خدمات مالی فاصله می‌گیرد. فرم‌های منحنی پوستر از بزرگ‌شدن همان ماژول‌های نشان می‌آیند، پس هر قطعه‌ی تازه بدون طراحی دوباره به خانواده اضافه می‌شود.",
                "The result is an identity in one electric blue and one lime green that steps away from the usual cold look of financial services. The curved shapes on the poster are the symbol's own modules scaled up, so every new piece joins the family without being redrawn.",
                "Resultatet är en identitet i en elektrisk blå och en limegrön som avviker från finansbranschens vanliga kyliga uttryck. De böjda formerna på affischen är symbolens egna moduler i större skala, så varje ny enhet blir en del av familjen utan att ritas om.",
              ),
              shots: [3],
            },
          ],
          palette: ["#0000FF", "#B8B800", "#EEEEEE", "#090909"],
        },
      },
      {
        slug: "darazar",
        kind: "graphic",
        index: "02",
        name: "Darazar",
        title: l("دارازر", "Darazar", "Darazar"),
        year: "2026",
        category: identityCategory,
        description: l(
          "طراحی هویت بصری، ست اداری و بسته‌بندی مینیمال برند طلای دارازر با ترکیب رنگ آبی کبالت و طلایی.",
          "Visual identity, stationery and minimal packaging for the gold brand Darazar, in cobalt blue and gold.",
          "Visuell identitet, kontorstryck och minimalistisk förpackning för guldvarumärket Darazar, i koboltblått och guld.",
        ),
        shots: [
          shot("darazar", 1, 1479, 728, l("صفحات هویت بصری دارازر", "Darazar identity pages", "Sidor ur Darazars identitet"), true),
          shot("darazar", 2, 715, 445, l("صفحه‌ی برند دارازر روی لپ‌تاپ", "Darazar brand page on a laptop", "Darazars varumärkessida på en laptop"), true),
          shot("darazar", 3, 715, 444, l("اقلام چاپی دارازر", "Darazar printed items", "Darazars trycksaker"), true),
          shot("darazar", 4, 723, 910, l("ست اداری دارازر", "Darazar stationery set", "Darazars kontorstryck"), true),
        ],
        layout: identityLayout,
        caseStudy: {
          client: l("دارازر — برند طلا", "Darazar — gold brand", "Darazar — guldvarumärke"),
          role: identityRole,
          scope: [
            l("نشان", "Logo", "Logotyp"),
            l("ست اداری", "Stationery", "Kontorstryck"),
            l("بسته‌بندی", "Packaging", "Förpackning"),
            l("صفحات راهنمای برند", "Brand pages", "Varumärkessidor"),
          ],
          cover: [0],
          sections: [
            {
              title: challenge,
              body: l(
                "دارازر طلا را در خالص‌ترین شکلش عرضه می‌کند: دقیق، اصیل و بی‌زمان. هویت باید همین را می‌گفت و از زبان پرزرق‌وبرق و شلوغ بازار طلا فاصله می‌گرفت.",
                "Darazar presents gold in its purest form: precise, authentic and timeless. The identity had to say exactly that and keep away from the ornate, crowded look of the gold market.",
                "Darazar presenterar guld i dess renaste form: exakt, äkta och tidlöst. Identiteten skulle säga just det och hålla sig borta från guldmarknadens överlastade formspråk.",
              ),
            },
            {
              title: approach,
              body: l(
                "طلا فقط در یک‌جا ظاهر می‌شود: تکه‌های تیز ورق طلا که مثل برش‌های یک شمش روی سطح می‌نشینند. بقیه‌ی سیستم ساکت است؛ آبی کبالت، مشکی و سفید با تایپوگرافی سریف ظریف و فضای خالی زیاد. نشان هم از همین تکه‌های زاویه‌دار ساخته شده است.",
                "Gold appears in one place only: sharp shards of gold leaf that sit on the surface like cuts from an ingot. The rest of the system is quiet: cobalt blue, black and white, a fine serif and plenty of empty space. The logo is built from the same angular shards.",
                "Guldet syns bara på ett ställe: vassa skärvor av bladguld som ligger på ytan som snitt ur en tacka. Resten av systemet är stillsamt: koboltblått, svart och vitt, en fin serif och gott om tomrum. Logotypen är byggd av samma kantiga skärvor.",
              ),
              shots: [1, 2],
            },
            {
              title: outcome,
              body: l(
                "سربرگ، پاکت، دفترچه و بسته‌بندی همه با یک قاعده ساخته می‌شوند: یک سطح رنگی تخت و یک تکه طلا. همین قاعده‌ی ساده باعث می‌شود هر قطعه‌ی تازه، از جعبه تا صفحه‌ی وب، بی‌درنگ دارازر دیده شود.",
                "Letterhead, envelope, notebook and packaging all follow one rule: a flat field of colour and a single shard of gold. That simple rule makes every new piece, from a box to a web page, read as Darazar at once.",
                "Brevpapper, kuvert, anteckningsbok och förpackning följer alla en regel: en plan färgyta och en enda guldskärva. Den enkla regeln gör att varje ny enhet, från en ask till en webbsida, genast känns som Darazar.",
              ),
              shots: [3],
            },
          ],
          palette: ["#3849AB", "#D4AF5A", "#161820", "#EFEFEF"],
        },
      },
      {
        slug: "saar",
        kind: "graphic",
        index: "03",
        name: "Saar Studio",
        title: l("استودیو سار", "Saar Studio", "Saar Studio"),
        year: "2026",
        category: identityCategory,
        description: l(
          "طراحی نشان و سیستم هویت بصری استودیو طراحی سار با الهام از ساختار پیکسلی و تایپوگرافی دوزبانه.",
          "Logo and identity system for Saar design studio, drawn from a pixel grid and bilingual typography.",
          "Logotyp och identitetssystem för designstudion Saar, hämtat ur ett pixelrutnät och tvåspråkig typografi.",
        ),
        shots: [
          shot("saar", 1, 1480, 728, l("نشان استودیو طراحی سار", "Saar design studio logo", "Designstudion Saars logotyp"), true),
          shot("saar", 2, 715, 444, l("کارت‌های استودیو سار", "Saar Studio cards", "Saar Studios kort"), true),
          shot("saar", 3, 715, 444, l("نشان سار روی دیوار استودیو", "Saar logo on the studio wall", "Saars logotyp på studions vägg"), true),
          shot("saar", 4, 724, 910, l("آیکون سه‌بعدی پرنده‌ی سار", "3D icon of the starling", "3D-ikon av staren"), true),
        ],
        layout: identityLayout,
        caseStudy: {
          client: l("استودیو طراحی سار", "Saar Design Studio", "Saar Design Studio"),
          role: identityRole,
          scope: [
            l("نشان و لوگوتایپ", "Symbol and logotype", "Symbol och logotyp"),
            l("کارت ویزیت", "Business cards", "Visitkort"),
            l("آیکون اپلیکیشن", "App icon", "Appikon"),
            l("نشان محیطی", "Studio signage", "Skyltning"),
          ],
          cover: [0],
          sections: [
            {
              title: challenge,
              body: l(
                "یک استودیوی طراحی به نشانی نیاز دارد که خودش نمونه‌کار باشد: ساده، به‌یادماندنی و قابل‌استفاده از کارت ویزیت تا دیوار استودیو. نام استودیو، «سار»، خودش یک تصویر آماده داشت.",
                "A design studio needs a mark that is a piece of work in itself: simple, memorable and usable from a business card to the studio wall. The studio's name, Saar, the Persian word for starling, already carried an image.",
                "En designstudio behöver en symbol som är ett arbetsprov i sig: enkel, minnesvärd och användbar från visitkort till studions vägg. Studions namn, Saar, det persiska ordet för stare, bar redan på en bild.",
              ),
            },
            {
              title: approach,
              body: l(
                "پرنده‌ی سار روی یک شبکه‌ی پیکسلی ساخته شد، هم‌خانواده با حروف پیکسلی لوگوتایپ، و درست وسط نوشته می‌نشیند و بخشی از حروف را می‌پوشاند. یک نارنجی گرم و مشکی، تمام پالت است. شبکه‌ی پیکسلی اجازه می‌دهد پرنده بدون لوگوتایپ هم به‌تنهایی کار کند.",
                "The starling is drawn on a pixel grid, in the same family as the pixel letters of the logotype, and perches in the middle of the wordmark, covering part of the letters. One warm orange and black make up the whole palette. The grid lets the bird work on its own, without the wordmark.",
                "Staren är ritad i ett pixelrutnät, i samma familj som logotypens pixelbokstäver, och sitter mitt i ordbilden där den täcker en del av bokstäverna. En varm orange och svart utgör hela paletten. Rutnätet gör att fågeln fungerar på egen hand, utan ordbilden.",
              ),
              shots: [1, 2],
            },
            {
              title: outcome,
              body: l(
                "پرنده به شخصیت استودیو تبدیل شد: روی کارت، روی دیوار و در آیکون سه‌بعدی اپلیکیشن همان شکل را دارد. هویتی که با دو رنگ و یک شبکه ساخته شده و در هر اندازه‌ای شناخته می‌شود.",
                "The bird became the studio's character: it keeps the same shape on the cards, on the wall and in the 3D app icon. An identity made of two colours and one grid that is recognisable at any size.",
                "Fågeln blev studions karaktär: den behåller samma form på korten, på väggen och i 3D-appikonen. En identitet gjord av två färger och ett rutnät, som känns igen i alla storlekar.",
              ),
              shots: [3],
            },
          ],
          palette: ["#ED7142", "#111111", "#E1E1E1", "#FFFFFF"],
        },
      },
    ],
  },
  {
    id: "podcast",
    number: "02",
    title: l("طراحی کاور پادکست", "Podcast Cover", "Poddomslag"),
    projects: [
      {
        slug: "monami",
        kind: "graphic",
        index: "04",
        name: "Monami Podcast",
        title: l("پادکست مونامی", "Monami Podcast", "Podden Monami"),
        year: "2025",
        category: l("کاور پادکست", "Podcast Cover", "Poddomslag"),
        description: l(
          "مجموعه کاور اپیزودهای پادکست مونامی با بیش از ۱۵۰ هزار شنونده؛ یک سیستم تصویری ثابت که برای هر اپیزود با تصویرسازی همان برند روایت می‌شود.",
          "Episode covers for the Monami podcast, with more than 150,000 listeners: one fixed visual system, retold for each episode with an illustration of its brand.",
          "Avsnittsomslag för podden Monami, med över 150 000 lyssnare: ett fast visuellt system som berättas om för varje avsnitt med en illustration av dess varumärke.",
        ),
        shots: [
          shot("monami", 1, 670, 671, l("کاور اپیزود ۱۷ مونامی، نشر پنگوئن", "Monami episode 17 cover, Penguin Books", "Omslag till Monami avsnitt 17, Penguin Books")),
          shot("monami", 2, 326, 326, l("کاور اپیزود ۰۳ مونامی، مرسدس بنز", "Monami episode 03 cover, Mercedes-Benz", "Omslag till Monami avsnitt 03, Mercedes-Benz")),
          shot("monami", 3, 326, 326, l("کاور اپیزود ۰۶ مونامی، کریستین دیور", "Monami episode 06 cover, Christian Dior", "Omslag till Monami avsnitt 06, Christian Dior")),
          shot("monami", 4, 326, 326, l("کاور اپیزود ۱۱ مونامی، ویزا", "Monami episode 11 cover, Visa", "Omslag till Monami avsnitt 11, Visa")),
          shot("monami", 5, 326, 326, l("کاور اپیزود ۲۲ مونامی، لوفت‌هانزا", "Monami episode 22 cover, Lufthansa", "Omslag till Monami avsnitt 22, Lufthansa")),
        ],
        layout: [[0], [1, 3], [2, 4]],
        details: [
          {
            label: l("مخاطب", "Audience", "Publik"),
            value: l("+۱۵۰ هزار شنونده", "150,000+ listeners", "Över 150 000 lyssnare"),
          },
        ],
        caseStudy: {
          client: l("پادکست مونامی", "Monami Podcast", "Podden Monami"),
          role: l(
            "طراحی کاور، در کنار تهیه و تدوین پادکست",
            "Cover design, alongside producing and editing the podcast",
            "Omslagsdesign, vid sidan av produktion och klippning av podden",
          ),
          scope: [
            l("سیستم کاور اپیزودها", "Episode cover system", "System för avsnittsomslag"),
            l("تصویرسازی", "Illustration", "Illustration"),
            l("تایپوگرافی دوزبانه", "Bilingual typography", "Tvåspråkig typografi"),
          ],
          cover: [0],
          sections: [
            {
              title: challenge,
              body: l(
                "هر اپیزود مونامی داستان یک برند است: از نشر پنگوئن و مرسدس بنز تا دیور، ویزا و لوفت‌هانزا. کاور باید در قاب کوچک اپلیکیشن‌های پادکست فوراً بگوید این اپیزود درباره‌ی کیست و هم‌زمان بی‌هیچ تردیدی «مونامی» دیده شود.",
                "Every Monami episode tells the story of one brand, from Penguin Books and Mercedes-Benz to Dior, Visa and Lufthansa. In the small frame of a podcast app, the cover has to say at once who the episode is about and still be unmistakably Monami.",
                "Varje avsnitt av Monami berättar historien om ett varumärke, från Penguin Books och Mercedes-Benz till Dior, Visa och Lufthansa. I poddapparnas lilla ruta ska omslaget genast visa vem avsnittet handlar om och ändå vara omisskännligt Monami.",
              ),
              shots: [1, 2],
            },
            {
              title: approach,
              body: l(
                "یک قالب ثابت ساخته شد: زمینه‌ی سبز تیره با شبکه‌ای کم‌رنگ، عنوان فارسی با زیرنویس انگلیسی در بالا، نشان مونامی در یک گوشه و شماره‌ی اپیزود در گوشه‌ی دیگر. تنها چیزی که عوض می‌شود تصویرسازی وسط است: یک شیء نمادین از همان برند با بافت چاپ قدیمی و یک رنگ مرجانی برای تأکید.",
                "One fixed template was built: a dark green ground with a faint grid, the Persian title with an English subtitle at the top, the Monami mark in one corner and the episode number in the other. Only the illustration in the middle changes: one emblematic object from the brand, with the texture of old print and a coral accent.",
                "En fast mall togs fram: mörkgrön botten med ett svagt rutnät, den persiska titeln med engelsk underrubrik överst, Monamis märke i ena hörnet och avsnittsnumret i det andra. Bara illustrationen i mitten byts: ett emblematiskt föremål från varumärket, med struktur från gammalt tryck och en korallröd accent.",
              ),
              shots: [3, 4],
            },
            {
              title: outcome,
              body: l(
                "مجموعه‌ای که کنار هم مثل قفسه‌ی یک کتابخانه دیده می‌شود و هر اپیزود تازه بدون طراحی از صفر به آن اضافه می‌شود. این کاورها چهره‌ی پادکستی هستند که بیش از ۱۵۰ هزار شنونده دارد.",
                "A series that reads like one shelf of a library, where each new episode joins without starting from zero. These covers are the face of a podcast with more than 150,000 listeners.",
                "En serie som ser ut som en hylla i ett bibliotek, där varje nytt avsnitt läggs till utan att börja från noll. Omslagen är ansiktet utåt för en podd med över 150 000 lyssnare.",
              ),
            },
          ],
          palette: ["#083C3C", "#F27063", "#A48065"],
        },
      },
    ],
  },
  {
    id: "social",
    number: "03",
    title: l("هویت بصری سوشال مدیا", "Social Media Visual Identity", "Visuell identitet för sociala medier"),
    projects: [
      {
        slug: "vanguard-social",
        kind: "graphic",
        index: "05",
        name: "Vanguard Showroom",
        title: l("شوروم ونگارد", "Vanguard Showroom", "Vanguard Showroom"),
        year: "2025",
        category: l("هویت بصری سوشال مدیا", "Social Media Visual Identity", "Visuell identitet för sociala medier"),
        description: l(
          "سیستم بصری صفحه‌ی اینستاگرام شوروم ونگارد تاور؛ قاب سرمه‌ای ثابت، عکس‌های گالری و تایپوگرافی یکدست در همه‌ی پست‌ها.",
          "Visual system for the Instagram page of the Vanguard Tower showroom: a fixed navy frame, gallery photographs and consistent typography across every post.",
          "Visuellt system för Vanguard Towers showroom på Instagram: en fast marinblå ram, gallerifoton och enhetlig typografi i alla inlägg.",
        ),
        shots: [1, 2, 3, 4, 5, 6, 7, 8].map((n) =>
          shot(
            "vanguard-social",
            n,
            228,
            408,
            l(`پست شماره‌ی ${n} شوروم ونگارد`, `Vanguard showroom post ${n}`, `Vanguard showroom, inlägg ${n}`),
          ),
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
    title: l("طراحی پوستر", "Poster & Typography", "Affisch & typografi"),
    projects: [
      {
        slug: "tabloma",
        kind: "graphic",
        index: "06",
        name: "Tabloma",
        title: l("تابلوما", "Tabloma", "Tabloma"),
        year: "2024",
        category: l("پوستر و تایپوگرافی", "Poster & Typography Design", "Affisch- och typografidesign"),
        description: l(
          "پوستر و تایپوگرافی شرکت مهندسی تابلوما؛ «جریان مهندسی پایدار» با خوشنویسی فارسی و شبکه‌ای از پروژه‌ها روی نقشه‌ی ایران.",
          "Poster and typography for the engineering company Tabloma: “a steady current of engineering”, with Persian calligraphy and a network of projects on the map of Iran.",
          "Affisch och typografi för ingenjörsföretaget Tabloma: ”en stadig ström av ingenjörskonst”, med persisk kalligrafi och ett nätverk av projekt på Irans karta.",
        ),
        shots: [
          shot("tabloma", 1, 635, 774, l("پوستر تابلوما با نقشه‌ی ایران", "Tabloma poster with the map of Iran", "Tablomas affisch med Irans karta")),
          shot("tabloma", 2, 484, 770, l("پوستر تایپوگرافی تابلوما", "Tabloma typography poster", "Tablomas typografiaffisch")),
        ],
        layout: [[0], [1]],
        stagger: true,
      },
    ],
  },
  {
    id: "exhibition",
    number: "05",
    title: l("غرفه و گرافیک نمایشگاهی", "Exhibition Graphics", "Mässgrafik"),
    projects: [
      {
        slug: "lifasa",
        kind: "graphic",
        index: "07",
        name: "Lifasa",
        title: l("لیفاسا", "Lifasa", "Lifasa"),
        year: "2025",
        category: l("گرافیک نمایشگاهی", "Exhibition Banner Design", "Mässgrafik"),
        description: l(
          "طراحی بنرهای غرفه‌ی لیفاسا صنعت، نماینده‌ی انحصاری Lifasa و Circutor در ایران، برای نمایشگاه سال ۲۰۲۵ تهران.",
          "Booth banners for Lifasa Sanat, the exclusive representative of Lifasa and Circutor in Iran, for the 2025 exhibition in Tehran.",
          "Monterbanderoller för Lifasa Sanat, exklusiv representant för Lifasa och Circutor i Iran, till 2025 års mässa i Teheran.",
        ),
        shots: [
          shot("lifasa", 1, 906, 422, l("بنر اصلی غرفه‌ی لیفاسا", "Main banner of the Lifasa booth", "Huvudbanderoll i Lifasas monter"), true),
          shot("lifasa", 2, 315, 423, l("بنر ستونی غرفه‌ی لیفاسا", "Column banner of the Lifasa booth", "Pelarbanderoll i Lifasas monter")),
          shot("lifasa", 3, 1248, 327, l("بنر محصولات لیفاسا", "Lifasa product banner", "Lifasas produktbanderoll"), true),
        ],
        layout: [[0, 2], [1]],
      },
      {
        slug: "betiss",
        kind: "graphic",
        index: "08",
        name: "Betiss",
        title: l("بتیس", "Betiss", "Betiss"),
        year: "2025",
        category: l("گرافیک نمایشگاهی", "Exhibition Banner Design", "Mässgrafik"),
        description: l(
          "طراحی بنر نمایشگاهی بتیس، شرکت دانش‌بنیان تولیدکننده‌ی درب‌های اتوماتیک.",
          "Exhibition banner for Betiss, a knowledge-based manufacturer of automatic doors.",
          "Mässbanderoll för Betiss, ett kunskapsbaserat företag som tillverkar automatiska dörrar.",
        ),
        shots: [shot("betiss", 1, 1167, 786, l("بنر نمایشگاهی بتیس", "Betiss exhibition banner", "Betiss mässbanderoll"), true)],
        layout: [[0]],
      },
    ],
  },
  {
    id: "catalog",
    number: "06",
    title: l("طراحی کاتالوگ", "Catalog Design", "Katalogdesign"),
    projects: [
      {
        slug: "vanguard-catalog",
        kind: "graphic",
        index: "09",
        name: "Vanguard Showroom",
        title: l("کاتالوگ ونگارد", "Vanguard Catalog", "Vanguards katalog"),
        year: "2025",
        category: l("کاتالوگ", "Catalog Design", "Katalogdesign"),
        description: l(
          "طراحی بروشور سه‌لت ونگارد تاور برای معرفی خدمات، دسته‌بندی محصولات و چشم‌انداز ۲۰۳۰ شرکت در بازار خلیج فارس.",
          "A tri-fold brochure for Vanguard Tower presenting its services, product categories and its 2030 vision for the Persian Gulf market.",
          "En trevikt broschyr för Vanguard Tower som presenterar tjänster, produktkategorier och företagets vision för 2030 på marknaden kring Persiska viken.",
        ),
        shots: [
          shot("vanguard-catalog", 1, 1054, 371, l("روی بروشور ونگارد", "Outside of the Vanguard brochure", "Utsidan av Vanguards broschyr"), true),
          shot("vanguard-catalog", 2, 1054, 371, l("داخل بروشور ونگارد", "Inside of the Vanguard brochure", "Insidan av Vanguards broschyr"), true),
        ],
        layout: [[0, 1]],
      },
      {
        slug: "gasso",
        kind: "graphic",
        index: "10",
        name: "Gasso",
        title: l("گازسو", "Gasso", "Gasso"),
        year: "2025",
        category: l("کاتالوگ صنعتی", "Industrial Catalog Design", "Industrikatalog"),
        description: l(
          "طراحی کاتالوگ تجهیزات آشپزخانه صنعتی.",
          "Catalog design for industrial kitchen equipment.",
          "Katalogdesign för utrustning till storkök.",
        ),
        shots: [shot("gasso", 1, 1105, 780, l("جلد کاتالوگ گازسو", "Cover of the Gasso catalog", "Omslag till Gassos katalog"), true)],
        layout: [[0]],
      },
    ],
  },
];

const typeLabel = l("نوع کار", "Type", "Typ");
const formatLabel = l("قالب", "Format", "Format");
const landscape = l("افقی ۱۶:۹", "Landscape 16:9", "Liggande 16:9");

export const motionProjects: Project[] = [
  {
    slug: "malisara",
    kind: "motion",
    index: "01",
    name: "Malisara",
    title: l("لوگوموشن مالی‌سرا", "Malisara logo motion", "Logoanimation för Malisara"),
    year: null,
    category: l("لوگوموشن", "Logo Motion", "Logoanimation"),
    description: l(
      "متحرک‌سازی نشان مالی‌سرا؛ شکل‌گیری فرم نشان و نشستن لوگوتایپ فارسی کنار آن.",
      "Animation of the Malisara logo: the symbol takes shape and the Persian logotype settles beside it.",
      "Animation av Malisaras logotyp: symbolen tar form och den persiska logotypen landar bredvid den.",
    ),
    shots: [shot("malisara", 1, 1360, 765, l("نمایی از لوگوموشن مالی‌سرا", "Still from the Malisara logo motion", "Stillbild ur Malisaras logoanimation"), true)],
    layout: [[0]],
    details: [
      { label: typeLabel, value: l("لوگوموشن", "Logo motion", "Logoanimation") },
      { label: formatLabel, value: landscape },
    ],
  },
  {
    slug: "basalam-yalda",
    kind: "motion",
    index: "02",
    name: "Basalam Yalda",
    title: l("گردونه‌ی یلدای باسلام", "Basalam Yalda wheel", "Basalams Yalda-hjul"),
    year: null,
    category: l("موشن کمپین", "Campaign Motion", "Kampanjfilm"),
    description: l(
      "موشن کمپین یلدای باسلام با شعار «یه قاچ ببر، جایزه ببر»؛ گردونه‌ی جایزه‌ای که از قاچ‌های هندوانه ساخته شده است.",
      "Motion for Basalam's Yalda campaign, with the slogan “take a slice, win a prize”: a prize wheel made of watermelon slices.",
      "Motion för Basalams Yalda-kampanj, med sloganen ”ta en skiva, vinn ett pris”: ett lyckohjul byggt av vattenmelonskivor.",
    ),
    shots: [shot("basalam-yalda", 1, 602, 1077, l("نمایی از موشن گردونه‌ی یلدای باسلام", "Still from the Basalam Yalda wheel motion", "Stillbild ur Basalams Yalda-film"))],
    layout: [[0]],
    details: [
      { label: typeLabel, value: l("موشن کمپین", "Campaign motion", "Kampanjfilm") },
      { label: formatLabel, value: l("عمودی ۹:۱۶", "Portrait 9:16", "Stående 9:16") },
    ],
  },
  {
    slug: "olympic-games",
    kind: "motion",
    index: "03",
    name: "Student Olympic of Intellectual Games",
    title: l(
      "المپیک بازی‌های فکری دانشجویان",
      "Student Olympics of Intellectual Games",
      "Studentolympiaden i tankespel",
    ),
    year: "2025",
    category: l("موشن رویداد", "Event Motion", "Eventfilm"),
    description: l(
      "موشن معرفی دومین المپیک بازی‌های فکری دانشجویان ایران؛ تایپوگرافی سه‌بعدی و بلوک‌های بازی روی یک شبکه‌ی نقشه‌کشی.",
      "Title motion for the second Student Olympics of Intellectual Games in Iran: 3D typography and game blocks on a drafting grid.",
      "Presentationsfilm för den andra studentolympiaden i tankespel i Iran: 3D-typografi och spelblock på ett ritningsrutnät.",
    ),
    shots: [shot("olympic-games", 1, 1511, 850, l("نمایی از موشن المپیک بازی‌های فکری دانشجویان", "Still from the Student Olympics motion", "Stillbild ur filmen för studentolympiaden"), true)],
    layout: [[0]],
    details: [
      { label: typeLabel, value: l("موشن رویداد", "Event motion", "Eventfilm") },
      { label: formatLabel, value: landscape },
    ],
  },
];

export const graphicProjects: Project[] = categories.flatMap((c) => c.projects);
export const allProjects: Project[] = [...graphicProjects, ...motionProjects];

export function findProject(slug: string | undefined): Project | undefined {
  return slug ? allProjects.find((p) => p.slug === slug) : undefined;
}
