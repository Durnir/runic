"use client";
import {
  Button,
  Card,
  Checkbox,
  Field,
  Input,
  Label,
  Slider,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@durnir/rushui";
import {
  IconDeviceDesktop,
  IconFolder,
  IconMoon,
  IconRotate,
  IconSun,
  IconUsers,
} from "@tabler/icons-react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";
import { corners, defaults, densities, useAppearance } from "../appearance";
import { ColourChoices } from "../colour-picker";
import { StageToolbar } from "./demo";

function label(name: string) {
  return name[0].toUpperCase() + name.slice(1);
}

/** Every colour token, by what it is for. */
const tokens = {
  Surfaces: ["background", "surface", "card", "popover", "muted", "inlay", "hover"],
  "Text and controls": [
    "ink",
    "secondary",
    "primary",
    "foreground",
    "lead",
    "on-lead",
    "lead-soft",
    "signal",
    "input",
    "border",
  ],
  Status: [
    "success",
    "on-success",
    "warning",
    "warning-fill",
    "on-warning",
    "destructive",
    "on-destructive",
  ],
};
/** Tokens are mixed from the theme's two colours, so paint each to read its value. */
function reader() {
  const context = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  const probe = document.createElement("span");
  probe.hidden = true;
  // Forced colours would turn every token into the system's text colour.
  probe.style.setProperty("forced-color-adjust", "none");
  document.body.append(probe);
  return {
    read(name: string) {
      if (!context) return "";
      probe.style.color = `var(--rush-${name})`;
      context.clearRect(0, 0, 1, 1);
      context.fillStyle = getComputedStyle(probe).color;
      context.fillRect(0, 0, 1, 1);
      const [r, g, b] = context.getImageData(0, 0, 1, 1).data;
      return `#${[r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("")}`;
    },
    done: () => probe.remove(),
  };
}

export function TokenTable() {
  const { settings } = useAppearance();
  const { resolvedTheme } = useTheme();
  const [values, set] = useState<Record<string, string>>({});
  useEffect(() => {
    const root = document.documentElement;
    function read() {
      const { read: paint, done } = reader();
      set(
        Object.fromEntries(
          Object.values(tokens)
            .flat()
            .map((name) => [name, paint(name)]),
        ),
      );
      done();
    }
    read();
    const observer = new MutationObserver(read);
    observer.observe(root, {
      attributes: true,
      attributeFilter: ["class", "style", "data-rush-theme"],
    });
    return () => observer.disconnect();
  }, []);
  return (
    <div className="token-table">
      <div className="panel-title">
        <h2>Colour tokens</h2>
        <span className="micro">
          {settings.theme === "own" ? "Your own" : label(settings.theme.replace("-", " "))},{" "}
          {values.ink ? resolvedTheme : "system"}
        </span>
      </div>
      {Object.entries(tokens).map(([group, names]) => (
        <section key={group}>
          <h3>{group}</h3>
          <dl>
            {names.map((name) => (
              <div key={name}>
                <dt>
                  <span style={{ backgroundColor: `var(--rush-${name})` }} />
                  <code>--rush-{name}</code>
                </dt>
                <dd>{values[name]}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  );
}

const modes = [
  ["light", IconSun],
  ["dark", IconMoon],
  ["system", IconDeviceDesktop],
] as const;
const initialWorkspace = {
  name: "RushUI",
  offline: true,
  wifi: true,
  storage: 32,
  share: false,
  comments: true,
};

export function ThemeStudio() {
  const { settings, update } = useAppearance();
  const { theme, setTheme } = useTheme();
  const [ready, mount] = useState(false);
  useEffect(() => mount(true), []);
  const [code, show] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const [stacked, setStacked] = useState(false);
  // Match the arrow keys and aria-orientation to the available space.
  useEffect(() => {
    if (code || !form.current) return;
    const observer = new ResizeObserver(([entry]) => {
      const rem = Number.parseFloat(getComputedStyle(document.documentElement).fontSize);
      setStacked(entry.contentRect.width < 11 * rem);
    });
    observer.observe(form.current);
    return () => observer.disconnect();
  }, [code]);
  const [draft, edit] = useState(initialWorkspace);
  const [saved, save] = useState(initialWorkspace);
  function change(values: Partial<typeof initialWorkspace>) {
    edit((current) => ({ ...current, ...values }));
    tell("");
  }
  const [note, tell] = useState("");
  const own =
    settings.theme === "own"
      ? `/* After the RushUI import */\n[data-rush-theme="own"] {\n  --rush-theme-ink: ${settings.ink};\n  --rush-theme-lead: ${settings.lead};\n}\n\n`
      : "";
  const snippet = `${own}<html${ready && theme === "dark" ? '\n  class="dark"' : ""}\n  data-rush-theme="${settings.theme}"\n  data-rush-corners="${settings.corners}"\n  data-rush-density="${settings.density}"\n>`;
  return (
    <>
      <div className="studio">
        <Card className="controls">
          <div className="panel-title">
            <h2>Appearance</h2>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                update(defaults);
                setTheme("system");
              }}
            >
              <IconRotate aria-hidden="true" />
              Reset
            </Button>
          </div>
          <fieldset>
            <legend>Mode</legend>
            <div className="segments">
              {modes.map(([mode, Icon]) => (
                <button
                  className="rush-control"
                  key={mode}
                  type="button"
                  aria-pressed={(ready ? theme : "system") === mode}
                  onClick={() => setTheme(mode)}
                >
                  <Icon aria-hidden="true" size={15} />
                  {label(mode)}
                </button>
              ))}
            </div>
          </fieldset>
          <ColourChoices />
          <fieldset>
            <legend>Corners</legend>
            <div className="segments">
              {corners.map((shape) => (
                <button
                  className="rush-control"
                  type="button"
                  key={shape}
                  aria-pressed={settings.corners === shape}
                  onClick={() => update({ ...settings, corners: shape })}
                >
                  {label(shape)}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>Density</legend>
            <div className="segments">
              {densities.map((density) => (
                <button
                  className="rush-control"
                  type="button"
                  key={density}
                  aria-pressed={settings.density === density}
                  onClick={() => update({ ...settings, density })}
                >
                  {label(density)}
                </button>
              ))}
            </div>
          </fieldset>
        </Card>
        <div className="stage studio-preview">
          <StageToolbar code={snippet} source={code} show={show} />
          {code ? (
            <div className="snippet">
              <p>
                {own
                  ? "Add the pair to your stylesheet and set these attributes on your root element."
                  : "Set these attributes on your root element."}{" "}
                Use the <code>dark</code> class for dark mode.
              </p>
              <pre>
                <code>{snippet}</code>
              </pre>
            </div>
          ) : (
            <form
              ref={form}
              onSubmit={(event) => {
                event.preventDefault();
                const workspace = { ...draft, name: draft.name.trim() };
                save(workspace);
                edit(workspace);
                tell("Saved in this preview.");
              }}
            >
              <Tabs
                defaultValue="workspace"
                orientation={stacked ? "vertical" : "horizontal"}
                className="flex-col gap-4"
              >
                <TabsList
                  aria-label="Workspace settings"
                  className={stacked ? "w-full" : undefined}
                >
                  <TabsTrigger value="workspace">
                    <IconFolder aria-hidden="true" />
                    Workspace
                  </TabsTrigger>
                  <TabsTrigger value="sharing">
                    <IconUsers aria-hidden="true" />
                    Sharing
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="workspace" className="grid content-start gap-3">
                  <Field label="Workspace name" lead={40 - draft.name.length}>
                    <Input
                      name="workspace"
                      autoComplete="off"
                      value={draft.name}
                      onChange={(event) => change({ name: event.target.value })}
                      maxLength={40}
                    />
                  </Field>
                  <Label className="setting-row">
                    Available offline
                    <Switch
                      checked={draft.offline}
                      onCheckedChange={(offline) => change({ offline })}
                    />
                  </Label>
                  <div className="grid gap-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span id="storage-label">Local storage limit</span>
                      <span className="text-sm font-semibold tabular-nums whitespace-nowrap">
                        {draft.storage} GB
                      </span>
                    </div>
                    <Slider
                      aria-labelledby="storage-label"
                      value={draft.storage}
                      min={8}
                      max={128}
                      step={8}
                      largeStep={16}
                      disabled={!draft.offline}
                      getAriaValueText={(_, value) => `${value} gigabytes`}
                      onValueChange={(storage) => change({ storage })}
                    />
                  </div>
                  <Label className="w-fit">
                    <Checkbox
                      disabled={!draft.offline}
                      checked={draft.wifi}
                      onCheckedChange={(wifi) => change({ wifi })}
                    />
                    Download on Wi-Fi only
                  </Label>
                </TabsContent>
                <TabsContent value="sharing" className="grid content-start gap-3">
                  <Label className="setting-row">
                    Allow public links
                    <Switch checked={draft.share} onCheckedChange={(share) => change({ share })} />
                  </Label>
                  <Label className="w-fit">
                    <Checkbox
                      checked={draft.comments}
                      onCheckedChange={(comments) => change({ comments })}
                    />
                    Allow team comments
                  </Label>
                </TabsContent>
              </Tabs>
              <div className="form-actions">
                <Button type="submit" disabled={!draft.name.trim()}>
                  Save changes
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => {
                    edit(saved);
                    tell("Changes discarded.");
                  }}
                >
                  Cancel
                </Button>
                <Button type="button" variant="link" onClick={() => show(true)}>
                  View code
                </Button>
              </div>
              <span role="status">{note || "Changes stay in this preview."}</span>
            </form>
          )}
        </div>
      </div>
      <TokenTable />
    </>
  );
}

export function ColourCard() {
  return (
    <Card className="quick">
      <ColourChoices />
      <Link href="/docs/v0/theming">Customise the theme</Link>
    </Card>
  );
}
