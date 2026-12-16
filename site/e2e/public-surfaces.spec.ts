import { expect, test } from "@playwright/test";

const expectedSiteOrigin = new URL(process.env.PUBLIC_SITE_URL || "https://briananderson.xyz")
  .origin;

const publicSurfaces = [
  { path: "/proof/", heading: "Claims & evidence", footerLabel: "claims & evidence" },
  {
    path: "/trace-one-answer/",
    heading: "How this site's AI works",
    footerLabel: "how ai works"
  }
];

test.describe("visitor-oriented secondary pages", () => {
  for (const surface of publicSurfaces) {
    test(`${surface.path} is prerendered and linked from the footer`, async ({ page }) => {
      await page.goto(surface.path);
      await expect(page.getByRole("heading", { level: 1, name: surface.heading })).toBeVisible();
      await expect(
        page
          .getByRole("navigation", { name: "Site and contact links" })
          .getByRole("link", { name: new RegExp(surface.footerLabel, "i") })
      ).toHaveAttribute("href", surface.path);
    });
  }

  test("machine-readable discovery includes canonical pages, not forwarding routes", async ({
    request
  }) => {
    const sitemap = await (await request.get("/sitemap.xml")).text();
    const llms = await (await request.get("/llms.txt")).text();
    const llmsFull = await (await request.get("/llms-full.txt")).text();

    for (const surface of publicSurfaces) {
      expect(sitemap).toContain(`${expectedSiteOrigin}${surface.path}`);
      expect(llms).toContain(`${expectedSiteOrigin}${surface.path}`);
      expect(llmsFull).toContain(`${expectedSiteOrigin}${surface.path}`);
    }
    const apiHost =
      expectedSiteOrigin === "https://dev.briananderson.xyz"
        ? "api-dev.briananderson.xyz"
        : "api.briananderson.xyz";
    expect(llms).toContain(`POST https://${apiHost}/mcp`);
    expect(llms).toContain("AI Systems and Concepts");
    expect(llms).toContain("AWS Certified Developer - Associate");
    expect(llms).toContain("May 2018 – May 2020");
    expect(sitemap).not.toContain(`${expectedSiteOrigin}/ai-evals/`);
    expect(sitemap).not.toContain(`${expectedSiteOrigin}/uses/`);
    expect(sitemap).toContain(`${expectedSiteOrigin}/now/`);
    expect(sitemap).not.toContain(`${expectedSiteOrigin}/following/`);
  });

  test("site metadata uses the human-facing page names", async ({ page }) => {
    await page.goto("/");
    const structuredData = await page
      .locator('script[type="application/ld+json"]')
      .first()
      .textContent();

    expect(structuredData).toContain("Claims & Evidence");
    expect(structuredData).toContain("How This Site's AI Works");
    expect(structuredData).not.toContain("AI Evaluation Trends");
  });

  test("terminal discovery uses plain visitor language", async ({ page }) => {
    await page.goto("/");
    const terminal = page.getByRole("combobox", { name: "Terminal command input" });

    await terminal.fill("claims");
    await expect(page.getByRole("option", { name: /claims & evidence/i })).toBeVisible();
    await terminal.press("Enter");
    await expect(page).toHaveURL(/\/proof\/$/);
  });

  test("uses forwards to the one canonical setup section", async ({ page }) => {
    await page.goto("/uses/");
    await expect(page).toHaveURL(/\/interests\/#setup$/);
    await expect(page.locator("#setup")).toBeVisible();
  });
});

for (const path of ["/", "/ops/", "/builder/"]) {
  test(`${path} keeps customers out of the homepage and puts the résumé in reach`, async ({
    page
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(path);
    const main = page.getByRole("main");
    await expect(main.getByRole("link", { name: "View résumé" })).toBeInViewport();
    await main.getByRole("button", { name: /show .* more/i }).click();
    await expect(main).not.toContainText(/Discover Financial|Gordon Food Service|Trident|0\.03%/i);
    const current = main.getByRole("navigation", { name: "Current projects" });
    for (const route of ["/projects/station/", "/projects/campfit/", "/now/"]) {
      const suffix = path === "/" ? "" : "?v=" + path.split("/")[1];
      await expect(current.locator(`a[href="${route}${suffix}"]`)).toHaveCount(1);
    }
  });
}

test("leader project filter keeps header destinations canonical", async ({ page }) => {
  await page.goto("/projects/");
  await page.getByLabel("Variant").selectOption("leader");
  await expect(page).toHaveURL(/v=leader/);
  const header = page.locator("header");
  for (const href of ["/", "/resume/", "/#contact"]) {
    await expect(header.locator(`a[href="${href}"]`)).toHaveCount(1);
  }
});

test("browser Find stays available on the résumé", async ({ page }) => {
  await page.goto("/resume/");
  await page.waitForLoadState("networkidle");
  for (const key of ["Control+f", "Meta+f"]) {
    await page.keyboard.press(key);
    await expect(page.getByTestId("fit-finder")).toHaveCount(0);
  }
});

test("the static header offers links while script-dependent controls are disabled", async ({
  browser,
  baseURL
}) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
  try {
    await page.goto("/");
    const header = page.locator("header");
    await expect(header.getByRole("combobox")).toBeDisabled();
    for (const name of ["Chat", "Fit Finder", "View keyboard shortcuts", "Toggle theme"]) {
      await expect(header.getByRole("button", { name, exact: true })).toBeDisabled();
    }
    await header.getByRole("link", { name: "./projects" }).click();
    await expect(page).toHaveURL(/\/projects\/$/);
    await page.setViewportSize({ width: 320, height: 568 });
    await expect(header.getByRole("button", { name: "Open navigation menu" })).toBeDisabled();
  } finally {
    await page.close();
  }
});

test("mobile command suggestions fit the viewport", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("/");
  await page.getByRole("combobox").fill("help");
  const options = page.getByRole("listbox");
  await expect(options).toBeVisible();
  const bounds = await options.boundingBox();
  expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(320);
  expect(bounds!.y + bounds!.height).toBeLessThanOrEqual(568);
});
