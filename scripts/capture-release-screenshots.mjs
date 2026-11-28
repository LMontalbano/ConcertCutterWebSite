import { chromium } from "@playwright/test";
import { mkdir } from "node:fs/promises";
import { resolve } from "node:path";

const appUrl = process.argv[2];
if (!appUrl) {
  console.error("Usage: node scripts/capture-release-screenshots.mjs <local-app-url>");
  process.exit(1);
}

const output = resolve("assets/screenshots");
await mkdir(output, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
const variants = [
  { language: "fr", theme: "dark" },
  { language: "fr", theme: "light" },
  { language: "en", theme: "dark" },
  { language: "en", theme: "light" },
];

for (const { language, theme } of variants) {
  await page.goto(appUrl, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Options", exact: true }).click();
  await page.locator("#language").selectOption(language);
  await page.getByRole("button", { name: /Enregistrer les options|Save options/ }).click();

  const root = page.locator("html");
  if (await root.getAttribute("data-theme") !== theme) {
    await page.locator(".theme-btn").click();
  }
  await root.waitFor({ state: "attached" });
  if (await root.getAttribute("data-theme") !== theme) {
    throw new Error(`Unable to switch ConcertCutter to the ${theme} theme`);
  }

  await page.getByRole("button", {
    name: language === "fr" ? "Exporter" : "Export",
    exact: true,
  }).click();
  await page.getByRole("button", {
    name: language === "fr" ? /Export Vidéo/ : /Video Export/,
  }).click();
  await page.getByRole("heading", {
    name: language === "fr" ? "Montage vidéo" : "Video Montage",
  }).waitFor();
  // Keep the public screenshots realistic without exposing the local Windows
  // account name or the developer checkout path.
  await page.locator("#montage-dir-input").fill(String.raw`C:\ConcertCutter\Exports\Concert Antidote`);
  await page.waitForFunction(() => {
    const images = [...document.querySelectorAll(".image-tile img, .image-clip img")];
    return images.length > 0 && images.every((image) => image.complete && image.naturalWidth > 0);
  });
  // Le canvas d’aperçu et les formes d’onde sont peints après le chargement
  // des images et de l’enveloppe audio ; attendre leur première frame évite
  // une capture noire lors d’un cache navigateur froid.
  await page.waitForTimeout(1_000);
  await page.screenshot({
    path: resolve(output, `concert-montage-${language}-${theme}.png`),
    animations: "disabled",
  });
  // Convert to WebP for the published site (requires ffmpeg in PATH):
  // ffmpeg -y -i concert-montage-<lang>-<theme>.png -c:v libwebp -quality 90 concert-montage-<lang>-<theme>.webp
  await page.getByRole("button", {
    name: language === "fr" ? "Fermer" : "Close",
    exact: true,
  }).first().click();
}

await browser.close();
