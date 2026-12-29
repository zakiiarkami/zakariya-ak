import { describe, expect, it } from "vitest";
import { parallaxShift } from "@/components/site/scroll";
import { resolveLang } from "@/data/i18n";
import { allProjects } from "@/data/portfolio-local";

describe("Portfolio behaviour", () => {
  it("keeps parallax inside the section gap on a narrow phone without disabling it", () => {
    for (const width of [320, 375, 390, 430]) {
      const shift = parallaxShift(-1.5, -60, width);
      expect(shift).toBeGreaterThan(0);
      expect(shift).toBeLessThan(width * 0.07);
    }
    expect(parallaxShift(1, 60, 1440)).toBe(60);
  });
  it("supports English and Swedish with Persian as the default", () => {
    expect(resolveLang("en")).toBe("en");
    expect(resolveLang("sv")).toBe("sv");
    expect(resolveLang(undefined)).toBe("fa");
    expect(resolveLang("de")).toBe("fa");
  });
  it("gives every identity project and Monami a complete case study", () => {
    for (const slug of ["medipay", "darazar", "saar", "monami"]) {
      const project = allProjects.find((p) => p.slug === slug);
      expect(project?.caseStudy?.sections).toHaveLength(3);
      expect(project?.caseStudy?.palette.length).toBeGreaterThan(0);
    }
  });
});
