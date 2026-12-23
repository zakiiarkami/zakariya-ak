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
import { findProject } from "@/data/portfolio";

// ?project=<slug> opens that project over the page, so every project has its own link.
// ?lang=en or ?lang=sv switches the language; Persian needs no param.
const searchSchema = z.object({ project: z.string().optional(), lang: z.string().optional() });

export const Route = createFileRoute("/")({
  validateSearch: searchSchema,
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
  return (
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
      <ProjectModal project={findProject(project)} />
      <Cursor />
    </MotionConfig>
    </LangProvider>
  );
}
