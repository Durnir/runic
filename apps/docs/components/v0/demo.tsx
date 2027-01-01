"use client";
import { Button, useStrokeGlide } from "@durnir/rushui";
import { IconCode, IconCopy, IconEye } from "@tabler/icons-react";
import { useState } from "react";
import { LINK_MARK } from "../page-link";

/** RushUI's angular check, etched along its path when the copy succeeds. */
function EtchedCheck() {
  return (
    <svg
      className="etched"
      aria-hidden="true"
      viewBox="0 0 16 16"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinejoin="miter"
      strokeLinecap="butt"
    >
      <path pathLength={1} d="M2.75 8.25 6.25 11.75 13.25 3.5" />
    </svg>
  );
}

export function CopyCode({ code }: { code: string }) {
  const [status, set] = useState("Copy code");
  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      set("Copied");
    } catch {
      set("Copy failed");
    }
    setTimeout(() => set("Copy code"), 1800);
  }
  return (
    <button
      type="button"
      className="icon rush-control"
      title={status}
      aria-label={status}
      onClick={copy}
    >
      {status === "Copied" ? <EtchedCheck /> : <IconCopy aria-hidden="true" />}
      <span className="sr-only" aria-live="polite">
        {status}
      </span>
    </button>
  );
}

const standard = ["primary", "secondary", "ghost"] as const;
const heights = ["sm", "md", "lg"] as const;
export function Demo({
  sizes = false,
  additional = false,
}: {
  sizes?: boolean;
  additional?: boolean;
}) {
  const variants = additional ? (["outline", "link", "destructive"] as const) : standard;
  const [message, update] = useState("");
  function report(label: string) {
    update(`${label} pressed`);
    setTimeout(() => update(""), 1400);
  }
  const labels = sizes
    ? ["Small", "Medium", "Large"]
    : variants.map((v) => v[0].toUpperCase() + v.slice(1));
  const code = `import { Button } from "@durnir/rushui";\n\nexport function Example() {\n  return (\n    <>\n${labels.map((label, i) => `      <Button ${sizes ? "size" : "variant"}="${sizes ? heights[i] : variants[i]}">${label}</Button>`).join("\n")}\n    </>\n  );\n}`;
  return (
    <Preview code={code}>
      <div className="sample">
        {labels.map((label, i) => (
          <Button
            key={label}
            size={sizes ? heights[i] : "md"}
            variant={sizes ? "primary" : variants[i]}
            onClick={() => report(label)}
          >
            {label}
          </Button>
        ))}
        <span role="status">{message}</span>
      </div>
    </Preview>
  );
}

const views = [
  ["Preview", IconEye, false],
  ["Code", IconCode, true],
] as const;
/** Switches a stage between its preview and its code, with a button that copies the code. */
export function StageToolbar({
  code,
  source,
  show,
}: {
  code: string;
  source: boolean;
  show: (source: boolean) => void;
}) {
  const glide = useStrokeGlide("button", { mark: LINK_MARK });
  return (
    <div className="toolbar" ref={glide}>
      {views.map(([name, Icon, on]) => (
        <button
          className="rush-control rush-tile"
          key={name}
          type="button"
          aria-pressed={source === on}
          onClick={() => show(on)}
        >
          <span className="rush-tile-mark" aria-hidden="true" />
          <span className="rush-tile-label">
            <Icon aria-hidden="true" /> {name}
          </span>
        </button>
      ))}
      <CopyCode code={code} />
    </div>
  );
}

export function Preview({ code, children }: { code: string; children: React.ReactNode }) {
  const [source, show] = useState(false);
  return (
    <div className="stage example">
      <StageToolbar code={code} source={source} show={show} />
      {source ? (
        <pre>
          <code>{code}</code>
        </pre>
      ) : (
        children
      )}
    </div>
  );
}
