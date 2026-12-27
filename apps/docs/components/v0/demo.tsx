"use client";
import { Button, Card } from "@durnir/runic";
import { Check, Code2, Copy, Eye } from "lucide-react";
import { useState } from "react";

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
      className="icon runic-control"
      title={status}
      aria-label={status}
      onClick={copy}
    >
      {status === "Copied" ? <Check /> : <Copy />}
      <span className="sr-only" aria-live="polite">
        {status}
      </span>
    </button>
  );
}

const standard = ["primary", "outline", "ghost"] as const;
const heights = ["sm", "md", "lg"] as const;
export function Demo({
  sizes = false,
  additional = false,
}: {
  sizes?: boolean;
  additional?: boolean;
}) {
  const variants = additional ? (["secondary", "link", "destructive"] as const) : standard;
  const [message, update] = useState("");
  function report(label: string) {
    update(`${label} pressed`);
    setTimeout(() => update(""), 1400);
  }
  const labels = sizes
    ? ["Small", "Medium", "Large"]
    : variants.map((v) => v[0].toUpperCase() + v.slice(1));
  const code = `import { Button } from "@durnir/runic";\n\nexport function Example() {\n  return (\n    <>\n${labels.map((label, i) => `      <Button ${sizes ? "size" : "variant"}="${sizes ? heights[i] : variants[i]}">${label}</Button>`).join("\n")}\n    </>\n  );\n}`;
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

export function Preview({ code, children }: { code: string; children: React.ReactNode }) {
  const [source, show] = useState(false);
  return (
    <Card className="example">
      <div className="toolbar">
        <button
          className="runic-control"
          type="button"
          aria-pressed={!source}
          onClick={() => show(false)}
        >
          <Eye /> Preview
        </button>
        <button
          className="runic-control"
          type="button"
          aria-pressed={source}
          onClick={() => show(true)}
        >
          <Code2 /> Code
        </button>
        <CopyCode code={code} />
      </div>
      {source ? (
        <pre>
          <code>{code}</code>
        </pre>
      ) : (
        children
      )}
    </Card>
  );
}
