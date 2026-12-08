import { expect, test } from "@playwright/test";
import { app } from "../../../app.config.ts";

// The standalone page links to Quizmage, which also contains this team generator (DECISIONS
// 2026-12-08): a normal link in the static HTML (crawlers, no JS), visible in phone and desktop
// browsers, with the address and words of the language on show.
const english = app.alsoIn;
const bulgarian = app.l10n.bg.alsoIn;

test("the link to Quizmage is in the static HTML: a normal, followable link", async ({ request }) => {
  const html = await (await request.get("./")).text();
  const link = /<a [^>]*data-text="also-in-link"[^>]*>([^<]*)<\/a>/.exec(html);
  expect(link?.[0]).toContain(`href="${english.url}"`);
  expect(link?.[0]).toContain('rel="noopener"');
  expect(link?.[0]).not.toContain("nofollow");
  expect(link?.[1]).toBe(english.linkText);
  expect(html).toContain(english.text);
});

test("the link to Quizmage is visible, a full tap target, in English by default", async ({ page }) => {
  await page.goto("./");
  const link = page.getByRole("link", { name: english.linkText });
  await link.scrollIntoViewIfNeeded();
  await expect(link).toBeVisible();
  await expect(link).toHaveAttribute("href", english.url);
  await expect(page.getByText(english.text)).toBeVisible();
  const box = await link.boundingBox();
  expect(box?.height).toBeGreaterThanOrEqual(44);
});

test("in Bulgarian the link goes to Quizmage's Bulgarian page", async ({ page }) => {
  await page.goto("./?lang=bg");
  const link = page.getByRole("link", { name: bulgarian.linkText });
  await link.scrollIntoViewIfNeeded();
  await expect(link).toBeVisible();
  await expect(link).toHaveAttribute("href", bulgarian.url);
  await expect(page.getByText(bulgarian.text)).toBeVisible();
});
