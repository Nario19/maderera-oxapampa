import { test, expect, type Page } from "@playwright/test";

async function revisar(page: Page) {
  const recortes = await page.evaluate(() => {
    const fallos: string[] = [];
    if (document.documentElement.scrollWidth > innerWidth)
      fallos.push("Página");
    for (const el of document.querySelectorAll<HTMLElement>(
      "header,nav,main,section,details[open],footer,dialog[open],button,a,summary,h1,h2,h3,p,label,#list,.ficha,.partida",
    )) {
      const r = el.getBoundingClientRect();
      if (!r.width) continue;
      if (
        r.left < -1 ||
        r.right > innerWidth + 1 ||
        el.scrollWidth > el.clientWidth + 1
      )
        fallos.push(el.tagName + " " + el.innerText.slice(0, 30));
    }
    return fallos;
  });
  expect(recortes).toEqual([]);
}
for (const [width, height] of [
  [320, 568],
  [360, 800],
  [390, 844],
  [568, 320],
  [844, 390],
  [768, 1024],
  [1024, 768],
  [1280, 720],
  [1440, 900],
  [1920, 1080],
  [2560, 1080],
]) {
  test.describe(width + "x" + height, () => {
    test.use({ viewport: { width, height }, hasTouch: width <= 1024 });
    test("portada, catálogo, contacto y cotización", async ({ page }) => {
      await page.goto("/");
      await page.evaluate(() => document.fonts.ready);
      await revisar(page);
      const filas = page.locator(".row");
      const zonas = page.locator(".zonas path");
      await expect(filas).toHaveCount(await zonas.count());
      const titulo = await page.locator("h1").boundingBox();
      const lista = await page.locator("#list").boundingBox();
      expect(titulo!.x + titulo!.width).toBeLessThanOrEqual(lista!.x + 1);
      for (const zona of await zonas.all()) {
        const rect = await zona.boundingBox();
        expect(rect!.x).toBeGreaterThanOrEqual(-1);
        expect(rect!.x + rect!.width).toBeLessThanOrEqual(width + 1);
      }
      await filas.nth(2).click();
      await expect(page.locator("dialog")).toBeVisible();
      await revisar(page);
      await page.locator('[name="notas"]').fill("Madera".repeat(40));
      await page.locator("form .cta").click();
      await expect(page.locator("#summary")).toBeVisible();
      await revisar(page);
      await page.locator("#close").click();
      await page.locator("nav a").first().click();
      for (const d of await page.locator("details").all()) {
        if ((await d.getAttribute("open")) === null)
          await d.locator("summary").click();
        await expect(d.locator(".ficha")).toBeVisible();
      }
      await revisar(page);
      await page.locator(".ficha button").last().click();
      await expect(page.locator("[name=notas]")).not.toHaveValue("");
      await page.locator("#close").click();
      await page.locator("#contacto button").click();
      await expect(page.locator("#summary")).toBeVisible();
      await page.locator("#close").click();
      await page.locator("footer a").click();
      await expect(page.locator("header")).toBeInViewport();
    });
  });
}
test("conservar los datos al girar el móvil", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.locator(".row").nth(1).click();
  await page.locator("[name=notas]").fill("Puerta de 90 cm");
  await page.setViewportSize({ width: 844, height: 390 });
  await revisar(page);
  await page.locator("form .cta").click();
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.locator("#summary")).toHaveValue(/Puerta de 90 cm/);
  await revisar(page);
});
