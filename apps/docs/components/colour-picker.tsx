"use client";

import { IconPalette } from "@tabler/icons-react";
import { type CSSProperties, useEffect, useId, useRef, useState } from "react";
import { type Appearance, defaults, type Scheme, schemes, useAppearance } from "./appearance";

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5]
    .map((i) => Number.parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
/** The contrast of an ink on white, the page colour in light mode. */
export const inkContrast = (hex: string) => 1.05 / (luminance(hex) + 0.05);

/** Pick a named theme and its shade, or an ink and a lead of your own. */
export function ColourChoices() {
  const { settings, update } = useAppearance();
  const id = useId();
  const own = settings.theme === "own";
  const scheme = own ? null : (settings.theme.split("-")[0] as Scheme);
  const contrast = inkContrast(settings.ink);
  const set = (next: Partial<Appearance>) => update({ ...settings, ...next });
  // A pair nobody has edited yet starts from the colours on screen.
  function startOwn() {
    const untouched = settings.ink === defaults.ink && settings.lead === defaults.lead;
    const from = scheme && untouched ? schemes[scheme] : null;
    const lead = from?.shades.find((shade) => shade.theme === settings.theme)?.lead;
    set({ theme: "own", ink: from?.ink ?? settings.ink, lead: lead ?? settings.lead });
  }
  return (
    <div className="colours">
      <fieldset>
        <legend>Colour</legend>
        <div className="segments">
          {(Object.keys(schemes) as Scheme[]).map((name) => (
            <button
              className="rush-control"
              type="button"
              key={name}
              aria-pressed={scheme === name}
              onClick={() => scheme !== name && set({ theme: name })}
            >
              {schemes[name].label}
            </button>
          ))}
          <button
            className="rush-control"
            type="button"
            aria-pressed={own}
            onClick={() => !own && startOwn()}
          >
            Your own
          </button>
        </div>
      </fieldset>
      {scheme ? (
        <fieldset>
          <legend>Shade</legend>
          <div className="shades">
            {schemes[scheme].shades.map(({ theme, label, lead, dark }) => (
              <button
                className="rush-control"
                type="button"
                key={theme}
                aria-pressed={settings.theme === theme}
                aria-label={`${label} shade`}
                onClick={() => set({ theme })}
              >
                <span aria-hidden="true">
                  <i />
                  <i style={{ "--lead": lead, "--dark-lead": dark } as CSSProperties} />
                </span>
                {label}
              </button>
            ))}
          </div>
        </fieldset>
      ) : (
        <fieldset aria-describedby={`${id}-note`}>
          <legend>Your pair</legend>
          <div className="pair-inputs">
            {(["ink", "lead"] as const).map((part) => (
              <label key={part} htmlFor={`${id}-${part}`}>
                <input
                  id={`${id}-${part}`}
                  type="color"
                  value={settings[part]}
                  onChange={(event) => set({ [part]: event.target.value })}
                />
                <span>
                  {part === "ink" ? "Ink" : "Lead"}
                  <code>{settings[part]}</code>
                </span>
              </label>
            ))}
          </div>
          <p id={`${id}-note`}>
            {contrast < 7
              ? `This ink is light for body text, at ${contrast.toFixed(1)} to 1 on white. Try a darker one.`
              : `Text reads at ${contrast.toFixed(1)} to 1 on white.`}
          </p>
        </fieldset>
      )}
    </div>
  );
}

/** The header's palette button and the panel it opens. */
export function ColourMenu() {
  const [open, toggle] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    function keys(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      toggle(false);
      button.current?.focus();
    }
    function outside(event: Event) {
      if (!root.current?.contains(event.target as Node)) toggle(false);
    }
    document.addEventListener("keydown", keys);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("keydown", keys);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [open]);
  return (
    <div className="palette" ref={root}>
      <button
        type="button"
        className="rush-control icon"
        aria-label="Colours"
        aria-expanded={open}
        ref={button}
        onClick={() => toggle(!open)}
      >
        <IconPalette aria-hidden="true" />
      </button>
      {open && (
        <div className="palette-panel">
          <ColourChoices />
        </div>
      )}
    </div>
  );
}
