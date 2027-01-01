"use client";

import { createContext, type ReactNode, useContext, useEffect, useState } from "react";
import { appearanceKey } from "@/lib/appearance";

/** The library's named themes: an ink, and three strengths of lead for light and dark mode. */
export const schemes = {
  pine: {
    label: "Pine",
    ink: "#10211b",
    shades: [
      { theme: "pine-deep", label: "Deep", lead: "#14523d", dark: "#4fae88" },
      { theme: "pine", label: "Pine", lead: "#1b6a4e", dark: "#62c49c" },
      { theme: "pine-bright", label: "Bright", lead: "#25805f", dark: "#7bd8b1" },
    ],
  },
  ice: {
    label: "Ice",
    ink: "#0f2733",
    shades: [
      { theme: "ice-pale", label: "Pale", lead: "#c2e9f6", dark: "#c2e9f6" },
      { theme: "ice", label: "Ice", lead: "#9fdcf2", dark: "#9fdcf2" },
      { theme: "ice-clear", label: "Clear", lead: "#78cdec", dark: "#78cdec" },
    ],
  },
} as const;
export type Scheme = keyof typeof schemes;
type Preset = (typeof schemes)[Scheme]["shades"][number]["theme"];
export type Theme = Preset | "own";
const presets: readonly string[] = Object.values(schemes).flatMap((scheme) =>
  scheme.shades.map((shade) => shade.theme),
);
export const corners = ["sharp", "rounded", "pill"] as const;
type Corners = (typeof corners)[number];
export const densities = ["comfortable", "compact"] as const;
type Density = (typeof densities)[number];

/** `ink` and `lead` are the reader's own pair, used when the theme is `own`. */
export type Appearance = {
  theme: Theme;
  ink: string;
  lead: string;
  corners: Corners;
  density: Density;
};
export const defaults: Appearance = {
  theme: "pine",
  ink: schemes.pine.ink,
  lead: "#1b6a4e",
  corners: "sharp",
  density: "comfortable",
};
const Preferences = createContext({ settings: defaults, update: (_next: Appearance) => {} });
export function useAppearance() {
  return useContext(Preferences);
}

const colour = (value: unknown): value is string =>
  typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value);

/** The boot script in lib/appearance does the same before the first paint. */
function apply({ theme, ink, lead, corners, density }: Appearance) {
  const root = document.documentElement;
  root.dataset.rushTheme = theme;
  root.dataset.rushCorners = corners;
  root.dataset.rushDensity = density;
  for (const [name, value] of [
    ["--rush-theme-ink", ink],
    ["--rush-theme-lead", lead],
  ]) {
    if (theme === "own") root.style.setProperty(name, value);
    else root.style.removeProperty(name);
  }
}
export function AppearanceProvider({ children }: { children: ReactNode }) {
  const [settings, set] = useState(defaults);
  useEffect(() => {
    function restore() {
      try {
        const saved = JSON.parse(localStorage.getItem(appearanceKey) ?? "null");
        // Check each choice on its own, so a retired value resets only itself.
        const next: Appearance = {
          theme: saved?.theme === "own" || presets.includes(saved?.theme) ? saved.theme : "pine",
          ink: colour(saved?.ink) ? saved.ink : defaults.ink,
          lead: colour(saved?.lead) ? saved.lead : defaults.lead,
          corners: corners.includes(saved?.corners) ? saved.corners : defaults.corners,
          density: densities.includes(saved?.density) ? saved.density : defaults.density,
        };
        apply(next);
        set(next);
      } catch {
        apply(defaults);
        set(defaults);
      }
    }
    restore();
    function sync(event: StorageEvent) {
      if (event.key === appearanceKey || event.key === null) restore();
    }
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  function update(next: Appearance) {
    apply(next);
    set(next);
    try {
      localStorage.setItem(appearanceKey, JSON.stringify(next));
    } catch {
      /* The active page still uses the selection. */
    }
  }
  return <Preferences.Provider value={{ settings, update }}>{children}</Preferences.Provider>;
}
