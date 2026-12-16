import { createFileRoute } from "@tanstack/react-router";
import { MotionConfig } from "motion/react";
import { z } from "zod";
import { Cursor } from "@/components/site/cursor";
import { Header } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { ProjectModal } from "@/components/site/project-modal";
import { HorizontalScroller } from "@/components/site/scroll";
import { About, Contact, Graphic, MotionWork } from "@/components/site/sections";
import { findProject } from "@/data/portfolio";

const title = "زکریا اکرمی — طراح گرافیک و موشن‌دیزاینر";
const description =
  "پورتفولیوی زکریا اکرمی: هویت بصری، کاور پادکست، پوستر، گرافیک نمایشگاهی، کاتالوگ و موشن دیزاین.";

// ?project=<slug> opens that project over the page, so every project has its own link.
const searchSchema = z.object({ project: z.string().optional() });

export const Route = createFileRoute("/")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { project } = Route.useSearch();
  return (
    <MotionConfig reducedMotion="user">
      <HorizontalScroller chrome={<Header />}>
        <Hero />
        <About />
        <Graphic />
        <MotionWork />
        <Contact />
      </HorizontalScroller>
      <ProjectModal project={findProject(project)} />
      <Cursor />
    </MotionConfig>
  );
}
