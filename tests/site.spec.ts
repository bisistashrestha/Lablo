import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const routes = [
  "/",
  "/about",
  "/subjects",
  "/subjects/ai",
  "/subjects/ai/exam-questions",
  "/subjects/ai/revise",
  "/subjects/bio-inspired-systems/revise",
  "/subjects/bio-inspired-systems",
  "/subjects/bio-inspired-systems/genetic-algorithm",
  "/subjects/bio-inspired-systems/particle-swarm-optimization",
  "/subjects/bio-inspired-systems/ant-colony-optimization",
  "/subjects/bio-inspired-systems/cuckoo-search",
  "/subjects/bio-inspired-systems/grey-wolf-optimizer",
  "/subjects/bio-inspired-systems/parallel-cellular-algorithm",
  "/subjects/bio-inspired-systems/gene-expression-programming",
  "/programs/tic-tac-toe-game",
  "/programs/vacuum-cleaner-agent",
  "/programs/eight-puzzle-dfs",
  "/programs/eight-puzzle-iterative-deepening",
  "/programs/eight-puzzle-a-star",
  "/programs/four-queens-hill-climbing",
  "/programs/eight-queens-simulated-annealing",
  "/programs/propositional-entailment-truth-table",
  "/programs/first-order-unification",
  "/programs/forward-chaining-crime-knowledge-base",
  "/programs/first-order-resolution-john-likes-peanuts",
  "/programs/alpha-beta-pruning",
  "/programs/tic-tac-toe-minimax-alpha-beta",
  "/programs/pyramid-tic-tac-toe-two-agents",
  "/programs/water-jug-dfs",
  "/programs/maze-dfs",
  "/programs/genetic-algorithm-timetable",
  "/programs/particle-swarm-timetable",
  "/programs/ant-colony-multi-robot-coordination",
  "/programs/cuckoo-search-feature-selection",
  "/programs/grey-wolf-optimizer-tsp",
  "/programs/parallel-cellular-knapsack",
  "/programs/gene-expression-symbolic-regression",
];

test("all published routes return one main heading", async ({ request }) => {
  for (const route of routes) {
    const response = await request.get(route);
    expect(response.status(), route).toBe(200);
    const html = await response.text();
    expect((html.match(/<h1\b/g) ?? []).length, route).toBe(1);
    expect(html, route).toContain('lang="en"');
  }
});

test("removed subject and experiment routes return 404", async ({ request }) => {
  for (const route of [
    "/subjects/computer-networks",
    "/subjects/object-oriented-modelling",
    "/programs/cn-hub-switch-router-basics",
  ]) {
    const response = await request.get(route);
    expect(response.status(), route).toBe(404);
  }
});

test("layout fits the required viewport widths", async ({ page }) => {
  for (const route of ["/", "/subjects/ai", "/programs/first-order-unification", "/about"]) {
    await page.goto(route);
    for (const width of [320, 768, 1280, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      const layout = await page.evaluate(() => {
        const viewportWidth = window.innerWidth;
        const overflow = [...document.querySelectorAll<HTMLElement>("body *")]
          .map((element) => ({
            tag: element.tagName.toLowerCase(),
            className: element.className,
            left: Math.round(element.getBoundingClientRect().left),
            right: Math.round(element.getBoundingClientRect().right),
            width: Math.round(element.getBoundingClientRect().width),
            overflowX: getComputedStyle(element).overflowX,
          }))
          .filter(
            ({ left, right, overflowX }) =>
              (left < 0 || right > viewportWidth) &&
              !["auto", "scroll", "hidden", "clip"].includes(overflowX),
          )
          .slice(0, 8);
        const scrollable = [...document.querySelectorAll<HTMLElement>("body *")]
          .filter((element) => element.scrollWidth > element.clientWidth + 1)
          .map((element) => ({
            tag: element.tagName.toLowerCase(),
            className: element.className,
            clientWidth: element.clientWidth,
            scrollWidth: element.scrollWidth,
            overflowX: getComputedStyle(element).overflowX,
          }))
          .slice(0, 8);
        return {
          viewportWidth,
          documentWidth: document.documentElement.scrollWidth,
          bodyWidth: document.body.scrollWidth,
          bodyRight: Math.round(document.body.getBoundingClientRect().right),
          overflow,
          scrollable,
        };
      });
      expect(
        layout.documentWidth <= width,
        `${route} at ${width}px: ${JSON.stringify(layout)}`,
      ).toBe(true);
    }
  }
});

test("keyboard users can skip navigation and use the mobile menu", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main-content$/);

  const menuButton = page.getByRole("button", { name: "Open menu" });
  await menuButton.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("navigation", { name: "Main navigation" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Close menu" })).toHaveAttribute(
    "aria-expanded",
    "true",
  );
});

test("search and subject filters announce and reflect their state", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("searchbox", { name: "Search programs" }).fill("vacuum");
  await expect(
    page.getByRole("heading", { name: "Vacuum Cleaner Agent for the Two-Room World" }),
  ).toBeVisible();
  await expect(page.locator(".result-count")).toHaveText("1 program");
  await page.getByRole("button", { name: "All labs" }).click();
  await expect(page.getByRole("button", { name: "All labs" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
});

for (const route of ["/", "/subjects/ai", "/programs/first-order-unification"]) {
  test(`axe WCAG 2.2 AA scan: ${route}`, async ({ page }) => {
    await page.goto(route);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    const report = results.violations
      .map((violation) => {
        const nodes = violation.nodes.map((node) => {
          const contrast = node.any.find((check) => check.id === "color-contrast")?.data;
          return `${node.target.join(", ")}${contrast ? ` ${contrast.fgColor}/${contrast.bgColor} (${contrast.contrastRatio}:1)` : ""}`;
        });
        return `${violation.id}: ${nodes.join("; ")}`;
      })
      .join("\n");
    expect(
      results.violations.map(({ id }) => id),
      report,
    ).toEqual([]);
  });
}
