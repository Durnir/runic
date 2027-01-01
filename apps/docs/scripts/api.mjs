// Reads the props of every exported component from RushUI's own types with the
// TypeScript API and writes .api/v0.json, which the API reference tables render.
// Runs before `next dev` and `next build`, so the tables always match the source.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { API, SignatureKind, SymbolFlags } from "typescript/sync";

const docs = join(dirname(fileURLToPath(import.meta.url)), "..");
const library = join(docs, "../../packages/rushui");
const primitives = join(library, "src/components/primitives");
const output = join(docs, ".api/v0.json");

/** Props every Base UI part accepts. They follow the part's own props. */
const shared = ["className", "style", "render"];
/** Base UI folders that hold shared types rather than a component. */
const helpers = new Set(["internals", "use-render", "merge-props", "utils", "types"]);
const tags = {
  Anchor: "a",
  Div: "div",
  Heading: "h2",
  Image: "img",
  LI: "li",
  OList: "ol",
  Paragraph: "p",
  TableDataCell: "td",
  TableHeaderCell: "th",
  TableRow: "tr",
  TableSection: "tbody",
  TextArea: "textarea",
  UList: "ul",
};
/** Parts whose element type is shared by several tags. */
const partTags = { TableCaption: "caption", TableFooter: "tfoot", TableHeader: "thead" };

const api = new API({ cwd: library });
try {
  const snapshot = api.createSnapshot({ openProjects: [join(library, "tsconfig.json")] });
  const { checker } = snapshot.getProjects()[0];
  const index = checker.getSymbolOfSourceFile(join(library, "src/index.ts"));
  const modules = {};
  const sources = {};

  for (const exported of checker.getExportsOfModule(index)) {
    if (!/^[A-Z][a-z]/.test(exported.name)) continue;
    // `export { Part }` lists and re-exports from index.ts arrive as aliases.
    const symbol =
      exported.flags & SymbolFlags.Alias ? checker.getAliasedSymbol(exported) : exported;
    if (!(symbol.flags & (SymbolFlags.Function | SymbolFlags.Variable))) continue;
    const file = symbol.declarations?.[0]?.path ?? "";
    if (!file.includes("/components/primitives/")) continue;
    const [signature] = checker.getSignaturesOfType(
      checker.getTypeOfSymbol(symbol),
      SignatureKind.Call,
    );
    if (!signature) continue;
    const name = basename(file).replace(/\.tsx?$/, "");
    sources[name] ??= readFileSync(join(primitives, `${name}.tsx`), "utf8");
    const defaults = { ...variants(sources[name]), ...destructured(sources[name], exported.name) };
    const part = { name: exported.name, ...describe(signature, defaults, exported.name) };
    modules[name] ??= [];
    modules[name].push(part);
  }

  // List each module's parts in the order its source declares them.
  const position = (source, part) => {
    const at = source.search(new RegExp(`(function|const) ${part}\\b`));
    return at < 0 ? Number.MAX_SAFE_INTEGER : at;
  };
  for (const [name, parts] of Object.entries(modules)) {
    parts.sort((a, b) => position(sources[name], a.name) - position(sources[name], b.name));
  }

  mkdirSync(dirname(output), { recursive: true });
  writeFileSync(output, `${JSON.stringify(modules, null, 2)}\n`);
  const count = Object.values(modules).flat().length;
  console.log(`API reference: ${count} parts in ${Object.keys(modules).length} modules`);

  function describe(signature, defaults, part) {
    if (!signature.getParameters().length) return { element: null, baseUi: null, props: [] };
    const props = [];
    let element = null;
    let baseUi = null;
    for (const prop of checker.getPropertiesOfType(checker.getParameterType(signature, 0))) {
      const path = prop.declarations?.[0]?.path ?? "";
      const origin = path.includes("/packages/rushui/src/")
        ? "rushui"
        : path.includes("/@base-ui/react/")
          ? "base-ui"
          : null;
      if (prop.name === "ref") {
        const tag = /HTML(\w*)Element/.exec(typeOf(prop))?.[1];
        if (tag !== undefined)
          element = partTags[part] ?? tags[tag] ?? (tag.toLowerCase() || "element");
        continue;
      }
      if (!origin) continue;
      const folder = /\/@base-ui\/react\/([a-z-]+)\//.exec(path)?.[1];
      if (folder && !helpers.has(folder)) baseUi ??= folder;
      const value = checker.getJsDocTagsOfSymbol(prop).find((tag) => tag.name === "default");
      const fallback = value?.text?.trim();
      props.push({
        name: prop.name,
        type: simplify(typeOf(prop)),
        default: defaults[prop.name] ?? (fallback && fallback !== "undefined" ? fallback : null),
        description: checker.getDocumentationCommentOfSymbol(prop).trim(),
        required: !(prop.flags & SymbolFlags.Optional),
        origin,
      });
    }
    const rank = (p) => (shared.includes(p.name) ? 2 : p.origin === "rushui" ? 0 : 1);
    props.sort((a, b) => rank(a) - rank(b));
    return { element, baseUi, props };
  }

  function typeOf(prop) {
    return checker.typeToString(checker.getTypeOfSymbol(prop));
  }
} finally {
  api.close();
}

/**
 * Reads the `defaultVariants` of every cva call in a module's source, and in
 * the shared `*-variants.ts` files it imports.
 */
function variants(source) {
  const defaults = {};
  const texts = [source];
  for (const [, file] of source.matchAll(/from "\.\.\/\.\.\/([\w-]+-variants)\.js"/g)) {
    texts.push(readFileSync(join(library, "src", `${file}.ts`), "utf8"));
  }
  for (const text of texts) {
    for (const [, body] of text.matchAll(/defaultVariants:\s*\{([^}]*)\}/g)) {
      for (const [, key, value] of body.matchAll(/(\w+):\s*"([^"]*)"/g)) {
        defaults[key] ??= `"${value}"`;
      }
    }
  }
  return defaults;
}

/** Reads defaults a part sets while destructuring its props, such as `delay = 0`. */
function destructured(source, part) {
  const params = new RegExp(`function ${part}(?:<[^>]*>)?\\(\\{([^}]*)\\}`).exec(source)?.[1] ?? "";
  const defaults = {};
  for (const [, key, value] of params.matchAll(/(\w+)\s*=\s*("[^"]*"|true|false|-?\d+)/g)) {
    defaults[key] = value;
  }
  return defaults;
}

/** Splits a type at its top-level `|`, leaving unions inside brackets alone. */
function members(type) {
  const parts = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < type.length; i++) {
    const c = type[i];
    if ("([{<".includes(c)) depth++;
    else if (")]}>".includes(c) && type[i - 1] !== "=") depth--;
    else if (depth === 0 && type.startsWith(" | ", i)) {
      parts.push(type.slice(start, i));
      start = i + 3;
    }
  }
  return [...parts, type.slice(start)];
}

/** Drops `undefined` and `null`, names Base UI's render and state types briefly and folds object literals. */
function simplify(type) {
  const kept = members(type).filter((part) => part !== "undefined" && part !== "null");
  let text = kept
    .map((part) => (kept.length === 1 && /^\(.*\)$/.test(part) ? part.slice(1, -1) : part))
    .join(" | ")
    .replace(/ComponentRenderFn<[^>]*>/g, "((props, state) => ReactElement)")
    .replace(/ReactElement<unknown, string \| JSXElementConstructor<any>>/g, "ReactElement")
    .replace(/\(\(state: \w+\) => (\w+) \| undefined\)/g, "((state) => $1)");
  for (let depth = 0; text.length > 72 && depth < 4; depth++) {
    const folded = text.replace(/\{[^{}]*\}/g, "{…}");
    if (folded === text) break;
    text = folded;
  }
  return text;
}
