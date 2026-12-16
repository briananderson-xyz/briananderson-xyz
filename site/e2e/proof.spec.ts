import { expect, test } from "@playwright/test";

test.describe("Claims & evidence", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/proof/");
  });

  test("renders every validated claim with its source, excerpt, state, and freshness", async ({
    page
  }) => {
    await expect(page.getByRole("heading", { level: 1, name: "Claims & evidence" })).toBeVisible();
    await expect(page.locator("article")).toHaveCount(12);
    await expect(page.getByText("Supporting excerpt from the source").first()).toBeVisible();
    await expect(page.getByText("Ledger reviewed").first()).toBeVisible();
    await expect(page.locator('a[href="/projects/discover-trident/"]')).toHaveCount(2);
    await expect(page.locator("time").first()).toHaveAttribute("datetime", /^\d{4}-\d{2}-\d{2}$/);
  });

  test("uses cautious evidence language", async ({ page }) => {
    await expect(page.locator("main header p")).toContainText(
      "Most sources are Brian's own project documentation, not independent verification."
    );
    await expect(
      page.getByText(/traceability, not independent verification/i).first()
    ).toBeVisible();
  });

  test("filters by evidence state with pressed-state semantics", async ({ page }) => {
    const selfReported = page.getByRole("button", { name: "Self-reported" });
    await selfReported.click();
    await expect(selfReported).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("article")).toHaveCount(2);
    await expect(page.getByText("Showing 2 of 12 claims.")).toBeVisible();

    const externallyCorroborated = page.getByRole("button", { name: "Externally corroborated" });
    await externallyCorroborated.click();
    await expect(page.locator("article")).toHaveCount(3);
    for (const publisher of ["Google Cloud", "Valtech"]) {
      await expect(
        page.getByRole("link", { name: `Read the ${publisher} case study` })
      ).toHaveCount(publisher === "Valtech" ? 2 : 1);
    }
  });

  test("is prerendered with all claims before client filtering", async ({ request }) => {
    const response = await request.get("/proof/");
    const html = await response.text();

    expect(response.ok()).toBe(true);
    expect((html.match(/<article/g) ?? []).length).toBe(12);
    expect(html).toContain("projects/discover-trident.md");
  });
});
