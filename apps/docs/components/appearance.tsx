"use client";

import { createContext, type ReactNode, useContext, useEffect, useState } from "react";

export const accents = ["fjord", "falu", "lichen", "ice", "plum", "latte", "graphite"] as const;
type Accent = (typeof accents)[number];
export const corners = ["rounded", "pill", "sharp"] as const;
type Corners = (typeof corners)[number];
type Appearance = { accent: Accent; buttons: "ink" | "accent"; corners: Corners };
export const defaults: Appearance = { accent: "fjord", buttons: "ink", corners: "rounded" };
const key = "runic-appearance";
const Preferences = createContext({ settings: defaults, update: (_next: Appearance) => {} });
export function useAppearance() {
  return useContext(Preferences);
}

function apply(value: Appearance) {
  document.documentElement.dataset.runicAccent = value.accent;
  document.documentElement.dataset.runicButtons = value.buttons;
  document.documentElement.dataset.runicCorners = value.corners;
}
export function AppearanceProvider({ children }: { children: ReactNode }) {
  const [settings, set] = useState(defaults);
  useEffect(() => {
    function restore() {
      try {
        const saved = JSON.parse(localStorage.getItem(key) ?? "null");
        // Check each choice on its own, so a retired accent such as "blue" or
        // "pine" resets only the accent and keeps the saved button style.
        const next: Appearance = {
          accent: accents.includes(saved?.accent) ? saved.accent : defaults.accent,
          buttons: ["ink", "accent"].includes(saved?.buttons) ? saved.buttons : defaults.buttons,
          corners: corners.includes(saved?.corners) ? saved.corners : defaults.corners,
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
      if (event.key === key || event.key === null) restore();
    }
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  function update(next: Appearance) {
    apply(next);
    set(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      /* The active page still uses the selection. */
    }
  }
  return <Preferences.Provider value={{ settings, update }}>{children}</Preferences.Provider>;
}
