import { createFileRoute } from "@tanstack/react-router";
import { MotionConfig } from "motion/react";
import { z } from "zod";
import { Cursor } from "@/components/site/cursor";
import { Header } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { ProjectModal } from "@/components/site/project-modal";
import { HorizontalScroller } from "@/components/site/scroll";
import { About, Contact, Graphic, MotionWork } from "@/components/site/sections";
import { LangProvider } from "@/components/site/lang";
import { resolveLang, ui } from "@/data/i18n";
import { portfolioQueryOptions } from "@/data/portfolio";
import { useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { PortfolioProvider } from "@/components/site/portfolio-context";

// ?project=<slug> opens that project over the page, so every project has its own link.
// ?lang=en or ?lang=sv switches the language; Persian needs no param.
const searchSchema = z.object({ project: z.string().optional(), lang: z.string().optional() });

export const Route = createFileRoute("/")({
  validateSearch: searchSchema,
  loader: async ({ context }) => {
    await context.queryClient.ensureQueryData(portfolioQueryOptions(context.queryClient));
  },
  pendingComponent: () => (
    <div
      className="flex h-screen items-center justify-center bg-background text-muted-foreground"
      role="status"
    >
      Loading portfolio… / در حال دریافت پورتفولیو…
    </div>
  ),
  errorComponent: () => <div role="alert">Portfolio unavailable. Please reload.</div>,
  notFoundComponent: () => <div>Project not found.</div>,
  head: ({ match }) => {
    const { title, description } = ui[resolveLang(match.search.lang)].meta;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: Index,
});

function Index() {
  const { project, lang: rawLang } = Route.useSearch();
  const lang = resolveLang(rawLang);
  const client = useQueryClient();
  const { data, isFetching } = useSuspenseQuery(portfolioQueryOptions(client));
  const content = data.portfolio;
  return (
    <PortfolioProvider data={content}>
      <LangProvider lang={lang}>
        <MotionConfig reducedMotion="user">
          {/* Remounts per language: the row changes direction and starts again from its first section. */}
          <HorizontalScroller key={lang} chrome={<Header />}>
            <Hero />
            <About />
            <Graphic />
            <MotionWork />
            <Contact />
          </HorizontalScroller>
          <ProjectModal project={content.allProjects.find((p) => p.slug === project)} />
          {data.error && (
            <div
              role="status"
              className="fixed start-4 bottom-4 z-[60] max-w-sm rounded border border-border bg-background p-3 text-xs text-muted-foreground"
            >
              {lang === "fa"
                ? "دریافت تغییرات ممکن نشد؛ نسخهٔ محفوظ نمایش داده می‌شود."
                : lang === "sv"
                  ? "Uppdateringen misslyckades. Sparat innehåll visas."
                  : "Updates unavailable; showing the saved portfolio."}{" "}
              <span className="block">{data.error}</span>{" "}
              <button
                type="button"
                disabled={isFetching}
                onClick={() => void client.invalidateQueries({ queryKey: ["portfolio"] })}
                className="ms-2 underline"
              >
                {lang === "fa" ? "تلاش دوباره" : lang === "sv" ? "Försök igen" : "Retry"}
              </button>
            </div>
          )}
          <span className="sr-only" aria-hidden="true" data-testid="portfolio-source">
            {data.source}
          </span>
          <Cursor />
        </MotionConfig>
      </LangProvider>
    </PortfolioProvider>
  );
}
