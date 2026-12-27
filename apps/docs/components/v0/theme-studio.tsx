"use client";
import {
  Button,
  Card,
  Checkbox,
  Input,
  Label,
  Slider,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  useStrokeGlide,
} from "@durnir/runic";
import {
  IconCheck,
  IconCode,
  IconDeviceDesktop,
  IconEye,
  IconFolder,
  IconMoon,
  IconRotate,
  IconSun,
  IconUsers,
} from "@tabler/icons-react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";
import { accents, corners, defaults, useAppearance } from "../appearance";
import { CopyCode } from "./demo";

function label(name: string) {
  return name[0].toUpperCase() + name.slice(1);
}

const tokens = [
  "background",
  "surface",
  "ink",
  "primary",
  "foreground",
  "signal",
  "muted",
  "secondary",
  "border",
  "input",
  "hover",
  "inlay",
  "success",
  "warning",
  "destructive",
];
export function TokenTable() {
  const { settings } = useAppearance();
  const { resolvedTheme } = useTheme();
  const [values, set] = useState<string[]>([]);
  useEffect(() => {
    const root = document.documentElement;
    function read() {
      const styles = getComputedStyle(root);
      set(tokens.map((name) => styles.getPropertyValue(`--runic-${name}`).trim()));
    }
    read();
    const observer = new MutationObserver(read);
    observer.observe(root, {
      attributes: true,
      attributeFilter: ["class", "data-runic-accent", "data-runic-buttons", "data-runic-corners"],
    });
    return () => observer.disconnect();
  }, []);
  return (
    <Card className="token-table">
      <div className="panel-title">
        <h2>Colour tokens</h2>
        <span className="micro">
          {settings.accent} / {values.length ? resolvedTheme : "system"}
        </span>
      </div>
      <dl>
        {tokens.map((name, i) => (
          <div key={name}>
            <dt>
              <span style={{ backgroundColor: `var(--runic-${name})` }} />
              <code>--runic-{name}</code>
            </dt>
            <dd>{values[i]}</dd>
          </div>
        ))}
      </dl>
    </Card>
  );
}

const modes = [
  ["light", IconSun],
  ["dark", IconMoon],
  ["system", IconDeviceDesktop],
] as const;
const initialWorkspace = {
  name: "Runic",
  offline: true,
  wifi: true,
  storage: 32,
  share: false,
  comments: true,
};

export function ThemeStudio() {
  const { settings, update } = useAppearance();
  const glide = useStrokeGlide("button");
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
  const snippet = `<html${ready && theme === "dark" ? '\n  class="dark"' : ""}\n  data-runic-accent="${settings.accent}"\n  data-runic-buttons="${settings.buttons}"\n  data-runic-corners="${settings.corners}"\n>`;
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
            <div ref={glide} className="segments">
              {modes.map(([mode, Icon]) => (
                <button
                  className="runic-control"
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
          <AccentChoices />
          <fieldset>
            <legend>Primary buttons</legend>
            <div ref={glide} className="segments">
              {(["ink", "accent"] as const).map((style) => (
                <button
                  className="runic-control"
                  type="button"
                  key={style}
                  aria-pressed={settings.buttons === style}
                  onClick={() => update({ ...settings, buttons: style })}
                >
                  {label(style)}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>Corners</legend>
            <div ref={glide} className="segments">
              {corners.map((shape) => (
                <button
                  className="runic-control"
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
        </Card>
        <Card className="studio-preview">
          <div className="toolbar">
            <button
              className="runic-control"
              type="button"
              aria-pressed={!code}
              onClick={() => show(false)}
            >
              <IconEye aria-hidden="true" />
              Preview
            </button>
            <button
              className="runic-control"
              type="button"
              aria-pressed={code}
              onClick={() => show(true)}
            >
              <IconCode aria-hidden="true" />
              Code
            </button>
            <CopyCode code={snippet} />
          </div>
          {code ? (
            <div className="snippet">
              <p>
                Set these attributes on your root element. Use the <code>dark</code> class for dark
                mode.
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
                  <div className="grid gap-2">
                    <label htmlFor="workspace">Workspace name</label>
                    <Input
                      id="workspace"
                      name="workspace"
                      autoComplete="off"
                      value={draft.name}
                      onChange={(event) => change({ name: event.target.value })}
                      maxLength={70}
                    />
                  </div>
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
                      <span className="font-runic-mono text-xs tabular-nums whitespace-nowrap">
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
                  variant="outline"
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
        </Card>
      </div>
      <TokenTable />
    </>
  );
}

function AccentChoices() {
  const { settings, update } = useAppearance();
  return (
    <fieldset>
      <legend>Accent colour</legend>
      <div className="swatches">
        {accents.map((accent) => (
          <button
            className="runic-control"
            type="button"
            key={accent}
            data-runic-accent={accent}
            aria-pressed={settings.accent === accent}
            onClick={() => update({ ...settings, accent })}
          >
            <span>{settings.accent === accent && <IconCheck aria-hidden="true" size={16} />}</span>
            {label(accent)}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
export function AccentPicker() {
  return (
    <Card className="quick">
      <AccentChoices />
      <Link href="/docs/v0/theming">Customise the theme</Link>
    </Card>
  );
}
