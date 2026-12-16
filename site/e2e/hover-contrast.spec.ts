import { expect, test, type Locator } from "@playwright/test";

// Assert the rendered colors, including the Tailwind cascade and hover variants.
// test:theme checks the contrast ratio of each pair.
async function expectFilled(control: Locator, background: string, foreground: string) {
  await control.hover();
  const colors = await control.evaluate(
    (el, tokens) => {
      const style = getComputedStyle(el);
      const rgb = (token: string) =>
        "rgb(" +
        style
          .getPropertyValue("--color-" + token)
          .trim()
          .split(/,\s*/)
          .join(", ") +
        ")";
      return {
        actual: [style.backgroundColor, style.color],
        expected: tokens.map(rgb)
      };
    },
    [background, foreground]
  );
  expect(colors.actual).toEqual(colors.expected);
}

for (const theme of ["light", "dark", "catppuccin"]) {
  test(`${theme} keeps button labels and gallery controls readable on hover`, async ({ page }) => {
    await page.addInitScript((name) => localStorage.setItem("theme", name), theme);
    await page.goto("/trace-one-answer/");
    const evidence = page.getByRole("link", { name: "Open Claims & evidence" });
    await expectFilled(evidence, "accent", "accent-contrast");
    await evidence.click();
    await expect(page).toHaveURL(/\/proof\/$/);
    await expectFilled(
      page.getByRole("button", { name: "All evidence" }),
      "accent",
      "accent-contrast"
    );

    await page.goto("/");
    for (const name of ["View résumé", "Projects", "Writing"]) {
      const link = page.locator("#about").getByRole("link", { name, exact: true });
      await expectFilled(link, "terminal-accent", "terminal-black");
    }
    await page.goto("/resume/");
    await expectFilled(
      page.getByRole("button", { name: /Print \/ Save as PDF/i }),
      "accent",
      "accent-contrast"
    );

    await page.goto("/projects/fairview-childrens-center/");
    await expect(page.getByRole("combobox")).toBeEnabled();
    await page.locator("section.not-prose button").first().click();
    for (const name of ["Previous image", "Next image", "Close lightbox"]) {
      await expectFilled(page.getByRole("button", { name }), "accent", "accent-contrast");
    }
  });
}
