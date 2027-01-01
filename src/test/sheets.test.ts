import { readFileSync } from "node:fs";
import { QueryClient } from "@tanstack/react-query";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  CACHE_MS,
  directVideo,
  embedUrl,
  fetchPortfolio,
  normalizePortfolio,
  parseSheet,
  portfolioQueryOptions,
  sheetIds,
  type SheetName,
} from "@/data/portfolio";
const names = Object.keys(sheetIds) as SheetName[];
const csv = Object.fromEntries(
  names.map((name) => [
    name,
    readFileSync(`${process.cwd()}/src/test/fixtures/sheets/${name}.csv`, "utf8"),
  ]),
) as Record<SheetName, string>;
const fixture = () =>
  Object.fromEntries(names.map((name) => [name, parseSheet(csv[name], name)])) as Record<
    SheetName,
    Record<string, string>[]
  >;
afterEach(() => vi.unstubAllGlobals());
describe("Sheets portfolio rules", () => {
  it("parses all five real schemas, including Persian and a quoted line break", () => {
    const data = fixture();
    expect(data.PROJECTS).toHaveLength(13);
    expect(data.MEDIA).toHaveLength(37);
    expect(data.PROFILE.find((r) => r["field"] === "name_fa")?.["value"]).toBe("زکریا اکرمی");
    expect(data.MEDIA.find((r) => r["project_slug"] === "gasso")?.["thumbnail_url"]).not.toContain(
      "\n",
    );
    const rows = parseSheet(
      csv.PROJECTS.split("\n")[0] +
        "\n" +
        'yes,no,1,new,identity,01,"نام, فارسی",Name,2026,Client,"line one\nline two, comma",,,/work/test.webp,,,',
      "PROJECTS",
    );
    expect(rows[0]?.["description_fa"]).toBe("line one\nline two, comma");
  });
  it("only displays published projects without deleting input rows", () => {
    const sheets = fixture();
    sheets.PROJECTS[0]!["published"] = "no";
    expect(normalizePortfolio(sheets).allProjects.some((p) => p.slug === "medipay")).toBe(false);
    expect(sheets.PROJECTS).toHaveLength(13);
  });
  it("groups each existing project by its selected published category", () => {
    const data = normalizePortfolio(fixture());
    expect(data.categories.map((c) => [c.id, c.projects.map((p) => p.slug)])).toEqual([
      ["identity", ["medipay", "darazar", "saar"]],
      ["podcast", ["monami"]],
      ["social", ["vanguard-social"]],
      ["poster", ["tabloma"]],
      ["exhibition", ["lifasa", "betiss"]],
      ["catalog", ["vanguard-catalog", "gasso"]],
    ]);
    expect(data.motionProjects.map((p) => p.slug)).toEqual([
      "malisara",
      "basalam-yalda",
      "olympic-games",
    ]);
  });
  it("sorts categories and projects by display order", () => {
    const sheets = fixture();
    sheets.CATEGORIES.find((r) => r["category_id"] === "podcast")!["display_order"] = "0";
    sheets.PROJECTS.find((r) => r["slug"] === "saar")!["display_order"] = "0";
    const data = normalizePortfolio(sheets);
    expect(data.categories[0]?.id).toBe("podcast");
    expect(data.categories[1]?.projects[0]?.slug).toBe("saar");
  });
  it("preserves featured flags, local covers, ordered Cloudinary images and studies", () => {
    const sheets = fixture();
    sheets.MEDIA.reverse();
    const project = normalizePortfolio(sheets).allProjects.find((p) => p.slug === "medipay")!;
    expect(project.featured).toBe(true);
    expect(project.cover).toBe("/work/medipay-1.webp");
    expect(project.shots[0]?.src).toContain("Medi_Pay_01.jpg");
    expect(project.shots).toHaveLength(4);
    expect(project.caseStudy?.sections).toHaveLength(3);
  });
  it("maps the profile and published timeline", () => {
    const data = normalizePortfolio(fixture());
    expect(data.profile.name.fa).toBe("زکریا اکرمی");
    expect(data.profile.telegram).toBe("https://t.me/zakariyaakrami");
    expect(data.timeline.map((g) => g.items.length)).toEqual([1, 3, 2]);
  });
  it("supports adding a project and related ordered video and image media", () => {
    const sheets = fixture();
    sheets.PROJECTS.push({
      ...sheets.PROJECTS[0],
      slug: "new-project",
      display_order: "0",
      category_id: "motion",
      cover_media_url: "/work/malisara-1.webp",
      video_url: "",
    });
    sheets.MEDIA.push(
      {
        project_slug: "new-project",
        display_order: "2",
        media_type: "image",
        media_url: "/work/malisara-1.webp",
      },
      {
        project_slug: "new-project",
        display_order: "1",
        media_type: "video",
        media_url: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
        thumbnail_url: "/work/malisara-1.webp",
      },
    );
    const p = normalizePortfolio(sheets).motionProjects[0]!;
    expect(p.slug).toBe("new-project");
    expect(p.shots.map((s) => s.type)).toEqual(["video", "image"]);
    expect(p.shots[0]?.poster).toBe("/work/malisara-1.webp");
  });
  it("uses the project cover as a poster when a video thumbnail is empty", () => {
    const sheets = fixture();
    sheets.MEDIA.push({
      project_slug: "basalam-yalda",
      display_order: "2",
      media_type: "video",
      media_url: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
      thumbnail_url: "",
    });
    expect(
      normalizePortfolio(sheets)
        .motionProjects.find((p) => p.slug === "basalam-yalda")
        ?.shots.find((s) => s.type === "video")?.poster,
    ).toBe("/work/basalam-yalda-1.webp");
  });
  it("rejects watch URLs as MP4 sources and separates embeds", () => {
    expect(directVideo("https://www.youtube.com/watch?v=abc")).toBeUndefined();
    expect(directVideo("https://vimeo.com/123")).toBeUndefined();
    expect(embedUrl("https://www.youtube-nocookie.com/embed/abc")).toBeDefined();
    expect(embedUrl("https://example.com/page")).toBeUndefined();
  });
  it("reports invalid schemas rather than silently accepting a different format", () =>
    expect(() => parseSheet("slug,title\na,b", "PROJECTS")).toThrow("PROJECTS: missing columns"));
  it("caches five fetches for 60 seconds and loads updated data after expiry", async () => {
    let published = true;
    const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
      const name = names.find((n) => String(input).includes(`gid=${sheetIds[n]}`))!;
      return new Response(
        name === "PROJECTS" && !published
          ? csv[name].replace("yes,yes,1,medipay", "no,yes,1,medipay")
          : csv[name],
      );
    });
    vi.stubGlobal("fetch", fetchMock);
    const client = new QueryClient();
    const opts = portfolioQueryOptions(client);
    expect(opts.staleTime).toBe(CACHE_MS);
    expect(opts.refetchInterval).toBe(60_000);
    const first = await client.fetchQuery(opts);
    expect(first.source).toBe("sheets");
    expect(fetchMock).toHaveBeenCalledTimes(5);
    await client.fetchQuery(opts);
    expect(fetchMock).toHaveBeenCalledTimes(5);
    published = false;
    client.setQueryData(opts.queryKey, first, { updatedAt: Date.now() - 60_001 });
    const next = await client.fetchQuery(opts);
    expect(fetchMock).toHaveBeenCalledTimes(10);
    expect(next.portfolio.allProjects.some((p) => p.slug === "medipay")).toBe(false);
    client.clear();
  });
  it("retains last verified content on refresh failure and local fallback on initial failure", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response("unavailable", { status: 503 })),
    );
    const client = new QueryClient();
    let result = await client.fetchQuery(portfolioQueryOptions(client));
    expect(result.source).toBe("local");
    expect(result.error).toContain("HTTP 503");
    client.setQueryData(
      ["portfolio"],
      { portfolio: normalizePortfolio(fixture()), source: "sheets", error: null },
      { updatedAt: 0 },
    );
    result = await client.fetchQuery(portfolioQueryOptions(client));
    expect(result.source).toBe("sheets");
    expect(result.error).toContain("HTTP 503");
    client.clear();
  });
  it("fetches and verifies the five sheets together", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(
        async (input: RequestInfo | URL) =>
          new Response(csv[names.find((n) => String(input).includes(`gid=${sheetIds[n]}`))!]),
      ),
    );
    expect((await fetchPortfolio()).portfolio.allProjects).toHaveLength(13);
  });
});
