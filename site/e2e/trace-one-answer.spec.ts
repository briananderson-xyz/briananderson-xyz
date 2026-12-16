import { expect, test } from "@playwright/test";

test.describe("How this site's AI works", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/trace-one-answer/");
  });

  test("renders a semantic, candid architecture flow", async ({ page }) => {
    await expect(page).toHaveTitle(/How This Site's AI Works/);
    await expect(
      page.getByRole("heading", { level: 1, name: "How this site's AI works" })
    ).toBeVisible();
    await expect(page.getByRole("heading", { name: "How answers are checked" })).toBeVisible();

    await expect(page.getByText("Dev (staging)", { exact: true }).first()).toBeVisible();
    await expect(page.getByRole("heading", { name: "Baseline pending" })).toHaveCount(0);
    const flow = page.getByRole("list").filter({
      has: page.getByRole("heading", { name: "Browser client prepares the request" })
    });
    await expect(flow.locator(":scope > li")).toHaveCount(6);
    await expect(page.getByText("External contract", { exact: true }).last()).toBeVisible();
    await expect(
      page.getByText(/20 requests per client per 15 minutes per Cloud Run instance/i)
    ).toBeVisible();
    await expect(page.getByText(/sanitized in the browser before rendering/i)).toBeVisible();
  });

  test("keeps the old evaluation URL as a canonical forwarding page", async ({ page }) => {
    await page.goto("/ai-evals/");
    await expect(page).toHaveURL(/\/trace-one-answer\/#answer-checks-heading$/);
    await expect(page.getByRole("heading", { name: "How answers are checked" })).toBeVisible();
  });

  test("is prerendered with canonical metadata and limitations", async ({ request }) => {
    const response = await request.get("/trace-one-answer/");
    const html = await response.text();

    expect(response.ok()).toBe(true);
    expect(html).toContain('rel="canonical" href="https://briananderson.xyz/trace-one-answer/"');
    expect(html).toContain("What this trace cannot prove");
    expect(html).toContain("live Cloudflare routing");
    expect(html).toContain("Do not submit");
    expect(html).toContain("secrets or confidential hiring material.");
  });

  test("does not overflow a 320px viewport", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 720 });
    await page.reload();

    const dimensions = await page.evaluate(() => ({
      clientWidth: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth
    }));

    expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.clientWidth);
  });
});
