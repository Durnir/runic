import { readFileSync } from "node:fs";
import {
  Kbd,
  KbdGroup,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@durnir/rushui";
import { IconChevronDown } from "@tabler/icons-react";
import { Fragment } from "react";
import Markdown from "react-markdown";
import { CopyCode } from "./demo";

type Prop = {
  name: string;
  type: string;
  default: string | null;
  description: string;
  required: boolean;
  origin: "rushui" | "base-ui";
};
type Part = { name: string; element: string | null; baseUi: string | null; props: Prop[] };

let reference: Record<string, Part[]> | undefined;
/** The parts of one module, read from .api/v0.json, which scripts/api.mjs writes. */
function parts(module: string) {
  reference ??= JSON.parse(readFileSync(".api/v0.json", "utf8")) as Record<string, Part[]>;
  const found = reference[module];
  if (!found) throw new Error(`No API reference for "${module}". Run node scripts/api.mjs.`);
  return found;
}

const title = (folder: string) =>
  folder.replace(
    /(^|-)([a-z])/g,
    (_, dash: string, letter: string) => `${dash && " "}${letter.toUpperCase()}`,
  );

/** The import line for a module's parts, or for `names` when a page needs fewer. */
export function Import({ module, names }: { module: string; names?: string[] }) {
  const list = names ?? parts(module).map((part) => part.name);
  const line = `import { ${list.join(", ")} } from "@durnir/rushui";`;
  // Long lists wrap at 80 columns rather than one name per line, to keep the block short.
  const lines = [""];
  for (const name of list) {
    const last = lines.length - 1;
    if (lines[last] && `  ${lines[last]} ${name},`.length > 80) lines.push(`${name},`);
    else lines[last] = lines[last] ? `${lines[last]} ${name},` : `${name},`;
  }
  const code =
    line.length <= 80
      ? line
      : `import {\n${lines.map((names) => `  ${names}`).join("\n")}\n} from "@durnir/rushui";`;
  return (
    <pre className="command import">
      <code>{code}</code>
      <CopyCode code={code} />
    </pre>
  );
}

/**
 * Code that may break after a bracket or between the words of a long name, so a
 * narrow column never cuts a word such as "boolean" in two.
 */
function Breakable({ children }: { children: string }) {
  const pieces = children
    .split(/(?<=[<([.])(?=\w)/)
    .flatMap((piece) => (/\w{16,}/.test(piece) ? piece.split(/(?<=[a-z])(?=[A-Z])/) : piece));
  return (
    <code>
      {pieces.map((piece, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: pieces of a fixed string
        <Fragment key={i}>
          {i > 0 && <wbr />}
          {piece}
        </Fragment>
      ))}
    </code>
  );
}

/** Props every part takes. The intro names them once instead of every table. */
const shared = new Set(["className", "style", "render"]);

/**
 * One table of props per part, generated from the library's types. Each part
 * is a disclosure drawn like the library's accordion, open when the module has
 * a single part. A native one works before the page's scripts run.
 */
export function ApiReference({ module }: { module: string }) {
  const list = parts(module);
  const bases = [...new Set(list.flatMap((part) => (part.baseUi ? [part.baseUi] : [])))];
  return (
    <div className="reference">
      {bases.length > 0 ? (
        <p>
          Built on Base UI{" "}
          {bases.map((base, i) => (
            <Fragment key={base}>
              {i > 0 && (i === bases.length - 1 ? " and " : ", ")}
              <a href={`https://base-ui.com/react/components/${base}`}>{title(base)}</a>
            </Fragment>
          ))}
          . Every part also takes <code>className</code>, <code>style</code> and the{" "}
          <a href="https://base-ui.com/react/handbook/composition">
            <code>render</code> prop
          </a>
          , plus the native attributes of the element it renders.
        </p>
      ) : (
        <p>
          Every part also takes <code>className</code> and the native attributes of the element it
          renders.
        </p>
      )}
      {list.map((part) => {
        const props = part.props.filter((prop) => !shared.has(prop.name));
        return (
          <details key={part.name} open={list.length === 1}>
            <summary className="rush-control rush-accordion-trigger" data-rush-density="compact">
              <h3 id={`api-${part.name}`} className="rush-accordion-label">
                <Breakable>{part.name}</Breakable>
                {part.element && <small>{`<${part.element}>`}</small>}
              </h3>
              <small>{props.length === 1 ? "1 prop" : `${props.length || "No"} props`}</small>
              <span className="rush-accordion-lead" aria-hidden="true">
                <IconChevronDown />
              </span>
            </summary>
            {props.length ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Prop</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Default</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {props.map((prop) => (
                    <TableRow key={prop.name}>
                      <TableCell className="align-top whitespace-normal">
                        <code>{prop.name}</code>
                        {prop.required && <span className="required">Required</span>}
                        {/* Narrow screens hide the Type column and show the type here. */}
                        <div className="inline-type">
                          <Breakable>{prop.type}</Breakable>
                        </div>
                        {prop.description && (
                          <Markdown
                            allowedElements={["p", "ul", "li", "code", "a", "em", "strong"]}
                            unwrapDisallowed
                            urlTransform={(url) =>
                              url.startsWith("/") ? `https://base-ui.com${url}` : url
                            }
                          >
                            {prop.description}
                          </Markdown>
                        )}
                      </TableCell>
                      <TableCell className="align-top whitespace-normal">
                        <Breakable>{prop.type}</Breakable>
                      </TableCell>
                      <TableCell className="align-top">
                        {prop.default ? <code>{prop.default}</code> : <small>None</small>}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <p className="rush-accordion-body">No props beyond the shared ones above.</p>
            )}
          </details>
        );
      })}
    </div>
  );
}

/**
 * A table of keys and what they do. Join a combination with `+`, as in
 * "Shift+Tab", and separate alternatives with " / ".
 */
// The first line sits where a single line would be in the middle of its row.
const keyboardCell = "py-[calc((var(--rush-row-height)-1.25rem)/2)] align-top";

export function Keyboard({ keys }: { keys: [string, string][] }) {
  return (
    <Table className="keyboard">
      <TableHeader>
        <TableRow>
          <TableHead>Key</TableHead>
          <TableHead>Action</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {keys.map(([combination, action]) => (
          <TableRow key={combination}>
            <TableCell className={keyboardCell}>
              {combination.split(" / ").map((alternative, i) => (
                <Fragment key={alternative}>
                  {i > 0 && " or "}
                  <KbdGroup>
                    {alternative.split("+").map((key) => (
                      <Kbd key={key}>{key}</Kbd>
                    ))}
                  </KbdGroup>
                </Fragment>
              ))}
            </TableCell>
            <TableCell className={`${keyboardCell} whitespace-normal`}>{action}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
