// Sheets is the main source; portfolio-local retains the original offline fallback.
import Papa from "papaparse";
import { queryOptions, type QueryClient } from "@tanstack/react-query";
import * as local from "./portfolio-local";
import { l, type L } from "./i18n";
export type { Project, Shot, Category, CaseStudy } from "./portfolio-local";
export { heroWords, toFa } from "./portfolio-local";
import type { Project, Shot, Category } from "./portfolio-local";

type Row = Record<string, string>;
export const sheetIds = {
  PROJECTS: "2075328650",
  MEDIA: "79542886",
  CATEGORIES: "193292167",
  PROFILE: "1348138195",
  TIMELINE: "825080414",
};
export type SheetName = keyof typeof sheetIds;
export const sheetUrl = (name: SheetName) =>
  `https://docs.google.com/spreadsheets/d/e/2PACX-1vTf-vpv85F1ZIizrZNtEzP6xmqrukF51a9k-8KaBQuKCPx0aVZzHZq7CSt-hl9OwSY2hCn5rjBqWddu/pub?gid=${sheetIds[name]}&single=true&output=csv`;
export const CACHE_MS = 60_000;
export type Portfolio = {
  profile: typeof local.profile;
  timeline: typeof local.timeline;
  categories: Category[];
  graphicProjects: Project[];
  motionProjects: Project[];
  allProjects: Project[];
};
export type PortfolioResult = {
  portfolio: Portfolio;
  source: "sheets" | "local";
  error: string | null;
};
export const fallbackPortfolio: Portfolio = {
  profile: local.profile,
  timeline: local.timeline,
  categories: local.categories,
  graphicProjects: local.graphicProjects,
  motionProjects: local.motionProjects,
  allProjects: local.allProjects,
};
const fallbackResult: PortfolioResult = {
  portfolio: fallbackPortfolio,
  source: "local",
  error: null,
};
const required: Record<SheetName, string[]> = {
  PROJECTS: [
    "published",
    "featured",
    "display_order",
    "slug",
    "category_id",
    "name_fa",
    "name_en",
    "cover_media_url",
    "video_url",
  ],
  MEDIA: [
    "project_slug",
    "display_order",
    "media_type",
    "media_url",
    "thumbnail_url",
    "width",
    "height",
  ],
  CATEGORIES: ["category_id", "title_fa", "title_en", "display_order", "published"],
  PROFILE: ["field", "value"],
  TIMELINE: ["published", "type", "display_order", "year", "description_fa", "description_en"],
};
export function parseSheet(text: string, name: SheetName): Row[] {
  const parsed = Papa.parse<Row>(text.replace(/^\uFEFF/, ""), {
    header: true,
    skipEmptyLines: "greedy",
    transform: (v) => v.trim(),
    transformHeader: (v) => v.trim(),
  });
  const missing = required[name].filter((key) => !parsed.meta.fields?.includes(key));
  if (missing.length || parsed.errors.length)
    throw new Error(
      `${name}: ${missing.length ? `missing columns: ${missing.join(", ")}` : parsed.errors[0]?.message}`,
    );
  return parsed.data;
}
const yes = (value: string | undefined) =>
  ["yes", "true", "1"].includes(value?.toLowerCase() ?? "");
const order = (row: Row) => Number(row["display_order"]) || 0;
const ordered = (rows: Row[]) => [...rows].sort((a, b) => order(a) - order(b));
function text(row: Row, key: string, previous?: L): L {
  const fa = row[`${key}_fa`] || previous?.fa || row[`${key}_en`] || "";
  const en = row[`${key}_en`] || previous?.en || fa;
  return l(fa, en, row[`${key}_sv`] || previous?.sv || en);
}
export function mediaUrl(value: string | undefined): string | undefined {
  const url = value?.trim();
  if (!url) return undefined;
  if (url.startsWith("/work/") || url.startsWith("/resume/"))
    return `${import.meta.env.BASE_URL}${url.slice(1)}`;
  try {
    return new URL(url).protocol === "https:" ? url : undefined;
  } catch {
    return undefined;
  }
}
export function directVideo(value: string | undefined): string | undefined {
  const url = mediaUrl(value);
  if (!url || !/\.mp4(?:[?#]|$)/i.test(url)) return undefined;
  return url;
}
export function embedUrl(value: string | undefined): string | undefined {
  const url = mediaUrl(value);
  if (!url) return undefined;
  const parsed = new URL(url);
  return (["www.youtube.com", "www.youtube-nocookie.com"].includes(parsed.hostname) &&
    /^\/embed\/[\w-]+$/.test(parsed.pathname)) ||
    (parsed.hostname === "player.vimeo.com" && /^\/video\/\d+$/.test(parsed.pathname))
    ? url
    : undefined;
}
export function normalizePortfolio(sheets: Record<SheetName, Row[]>): Portfolio {
  const catRows = ordered(sheets.CATEGORIES.filter((r) => yes(r["published"])));
  const ids = new Set(catRows.map((r) => r["category_id"]));
  const seen = new Set<string>();
  const projects = ordered(
    sheets.PROJECTS.filter((r) => yes(r["published"]) && ids.has(r["category_id"])),
  ).map((r): Project => {
    const slug = r["slug"];
    if (!slug || seen.has(slug))
      throw new Error(`PROJECTS: missing or duplicate slug ${slug ?? ""}`);
    seen.add(slug);
    const old = local.allProjects.find((p) => p.slug === slug);
    const cat = catRows.find((c) => c["category_id"] === r["category_id"]);
    if (!cat) throw new Error(`PROJECTS: unknown category for ${slug}`);
    const shots: Shot[] = ordered(sheets.MEDIA.filter((m) => m["project_slug"] === slug)).map(
      (m): Shot => {
        const src =
          m["media_type"] === "video"
            ? directVideo(m["media_url"])
            : m["media_type"] === "embed"
              ? embedUrl(m["media_url"])
              : mediaUrl(m["media_url"]);
        if (!src || !["image", "video", "embed"].includes(m["media_type"] ?? ""))
          throw new Error(`MEDIA: unsupported or invalid URL for ${slug}`);
        const type = m["media_type"] as "image" | "video" | "embed";
        const poster =
          mediaUrl(m["thumbnail_url"]) ||
          (type === "video" || type === "embed"
            ? mediaUrl(r["cover_media_url"]) || old?.shots[0]?.src
            : undefined);
        return {
          src,
          w: Number(m["width"]) > 0 ? Number(m["width"]) : 1600,
          h: Number(m["height"]) > 0 ? Number(m["height"]) : 900,
          alt: text(
            m,
            "alt",
            old?.shots[shotsIndex(m, sheets.MEDIA, slug)]?.alt ?? text(r, "name"),
          ),
          type,
          ...(poster ? { poster } : {}),
          ...(m["caption"] ? { caption: l(m["caption"], m["caption"], m["caption"]) } : {}),
        };
      },
    );
    const coverUrl = mediaUrl(r["cover_media_url"]);
    const coverVideo = directVideo(coverUrl);
    const cover = coverVideo ? undefined : coverUrl;
    const video = directVideo(r["video_url"]) || coverVideo;
    if (r["video_url"] && !directVideo(r["video_url"]))
      throw new Error(`PROJECTS: video_url must be a direct MP4 for ${slug}`);
    if (!shots.length && cover)
      shots.push({
        src: cover,
        w: old?.shots[0]?.w ?? 1600,
        h: old?.shots[0]?.h ?? 900,
        alt: text(r, "name"),
        type: "image",
      });
    const indexes = shots.map((_, i) => i);
    const canKeepLayout = old && old.shots.length === shots.length;
    const caseStudy = old?.caseStudy
      ? {
          ...old.caseStudy,
          client: r["client"] ? l(r["client"], r["client"], r["client"]) : old.caseStudy.client,
          role: r["role"] ? l(r["role"], r["role"], r["role"]) : old.caseStudy.role,
          cover: old.caseStudy.cover.filter((i) => i < shots.length),
          sections: old.caseStudy.sections.map((part) => ({
            ...part,
            ...(part.shots ? { shots: part.shots.filter((i) => i < shots.length) } : {}),
          })),
        }
      : undefined;
    return {
      slug,
      kind: r["category_id"] === "motion" ? "motion" : "graphic",
      index: r["project_index"] || String(order(r)).padStart(2, "0"),
      name: r["name_en"] || r["name_fa"] || slug,
      title: text(r, "name", old?.title),
      year: r["year"] || null,
      category: text(cat, "title", old?.category),
      description: text(r, "description", old?.description),
      shots,
      layout: canKeepLayout
        ? old.layout
        : indexes.reduce<number[][]>((cols, i) => {
            if (i % 2 === 0) cols.push([i]);
            else cols[cols.length - 1]?.push(i);
            return cols;
          }, []),
      featured: yes(r["featured"]),
      categoryId: r["category_id"] || "",
      ...(cover ? { cover } : {}),
      ...(video ? { video } : {}),
      ...(caseStudy ? { caseStudy } : {}),
      ...(old?.stagger ? { stagger: true } : {}),
      ...(old?.details ? { details: old.details } : {}),
    };
  });
  const categories: Category[] = catRows
    .filter((r) => r["category_id"] !== "motion")
    .map((r) => ({
      id: r["category_id"] || "",
      number: String(order(r)).padStart(2, "0"),
      title: text(r, "title", local.categories.find((c) => c.id === r["category_id"])?.title),
      projects: projects.filter((p) => p.categoryId === r["category_id"]),
    }));
  const fields = Object.fromEntries(sheets.PROFILE.map((r) => [r["field"], r["value"]]));
  const profile = {
    ...local.profile,
    name: text(fields, "name", local.profile.name),
    nameFa: fields["name_fa"] || local.profile.nameFa,
    nameEn: fields["name_en"] || local.profile.nameEn,
    role: text(fields, "role", local.profile.role),
    roleEn: fields["role_en"] || local.profile.roleEn,
    bio: text(fields, "bio", local.profile.bio),
    born: fields["born"]
      ? l(
          fields["born"],
          fields["born_en"] || local.profile.born.en,
          fields["born_sv"] || local.profile.born.sv,
        )
      : local.profile.born,
    portrait: mediaUrl(fields["portrait_url"]) || local.profile.portrait,
    resume: mediaUrl(fields["resume_url"]) || local.profile.resume,
    email: fields["email"] || local.profile.email,
    phoneHref: /^tel:[+\d -]+$/.test(fields["phone_href"] || "")
      ? fields["phone_href"]!
      : local.profile.phoneHref,
    phoneLabel: fields["phone_label"] || local.profile.phoneLabel,
    telegram: mediaUrl(fields["telegram_url"]) || local.profile.telegram,
    telegramHandle: fields["telegram_handle"] || local.profile.telegramHandle,
  };
  const groupTypes = ["education", "experience", "exhibition"];
  const timeline = groupTypes.map((type, i) => {
    const old = local.timeline[i]!;
    return {
      ...old,
      items: ordered(
        sheets.TIMELINE.filter(
          (r) =>
            yes(r["published"]) &&
            (r["type"] === type || (type === "exhibition" && r["type"] === "exhibitions")),
        ),
      ).map((r) => {
        const previous = old.items.find((item) => item.text.fa === r["description_fa"]);
        return {
          year: l(
            r["year"] || "",
            r["year_en"] || previous?.year.en || r["year"] || "",
            r["year_sv"] || previous?.year.sv || r["year"] || "",
          ),
          text: text(r, "description", previous?.text),
        };
      }),
    };
  });
  return {
    profile,
    timeline,
    categories,
    graphicProjects: categories.flatMap((c) => c.projects),
    motionProjects: projects.filter((p) => p.kind === "motion"),
    allProjects: projects,
  };
}
function shotsIndex(row: Row, rows: Row[], slug: string) {
  return ordered(rows.filter((r) => r["project_slug"] === slug)).indexOf(row);
}
export async function fetchPortfolio(signal?: AbortSignal): Promise<PortfolioResult> {
  const entries = await Promise.all(
    (Object.keys(sheetIds) as SheetName[]).map(async (name) => {
      let response: Response;
      try {
        response = await fetch(sheetUrl(name), {
          signal: signal
            ? AbortSignal.any([signal, AbortSignal.timeout(20_000)])
            : AbortSignal.timeout(20_000),
          cache: "no-store",
        });
      } catch (e) {
        throw new Error(`${name}: ${e instanceof Error ? e.message : "CSV request failed"}`);
      }
      if (!response.ok) throw new Error(`${name}: HTTP ${response.status}`);
      return [name, parseSheet(await response.text(), name)] as const;
    }),
  );
  return {
    portfolio: normalizePortfolio(Object.fromEntries(entries) as Record<SheetName, Row[]>),
    source: "sheets",
    error: null,
  };
}
export function portfolioQueryOptions(client: QueryClient) {
  return queryOptions({
    queryKey: ["portfolio"],
    staleTime: CACHE_MS,
    refetchInterval: CACHE_MS,
    refetchIntervalInBackground: false,
    retry: false,
    queryFn: async ({ signal }): Promise<PortfolioResult> => {
      if (typeof window === "undefined") return fallbackResult;
      try {
        return await fetchPortfolio(signal);
      } catch (e) {
        const previous = client.getQueryData<PortfolioResult>(["portfolio"]);
        return {
          ...(previous ?? fallbackResult),
          error: e instanceof Error ? e.message : "CSV request failed",
        };
      }
    },
  });
}
