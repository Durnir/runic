import type { Locator, Page } from "@playwright/test";

export type Rgb = [number, number, number];

/** A token's computed value, in the form `toHaveCSS` compares. */
export function token(page: Page, name: string) {
  return page.evaluate((token) => {
    const probe = document.createElement("i");
    probe.style.backgroundColor = `var(--rush-${token})`;
    document.body.append(probe);
    const value = getComputedStyle(probe).backgroundColor;
    probe.remove();
    return value;
  }, name);
}

/** CSS colours as sRGB. Themes mix in oklab, so painting is the only reliable way to read them. */
export function paint(page: Page, colours: string[]): Promise<Rgb[]> {
  return page.evaluate((values) => {
    const context = document
      .createElement("canvas")
      .getContext("2d", { willReadFrequently: true }) as CanvasRenderingContext2D;
    return values.map((value) => {
      context.clearRect(0, 0, 1, 1);
      context.fillStyle = value;
      context.fillRect(0, 0, 1, 1);
      const [r, g, b] = context.getImageData(0, 0, 1, 1).data;
      return [r, g, b] as [number, number, number];
    });
  }, colours);
}

function luminance(rgb: Rgb) {
  const [r, g, b] = rgb.map((v) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
export function contrast(a: Rgb, b: Rgb) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

export const background = (locator: Locator, pseudo?: string) =>
  locator.evaluate((el, part) => getComputedStyle(el, part).backgroundColor, pseudo);
