import { readFileSync } from "node:fs";
import Link from "next/link";
import Markdown from "react-markdown";
import { release } from "@/lib/docs";
import { CopyCode, Demo, Preview } from "./demo";
import {
  DensitySizes,
  FocusPair,
  MenuPair,
  MotionTimings,
  SelectedPair,
  StateSpecimen,
  TypeSpecimen,
} from "./language";
import { EmptyPair, ErrorPair, OpenPlacePair, StationPair, SubmitPair } from "./patterns";
import { ApiReference, Import, Keyboard } from "./reference";
import { ColourCard, ThemeStudio } from "./theme-studio";

const version = "v0";
const install = "pnpm add @durnir/rushui@0";
function Changelog() {
  const text = readFileSync("../../packages/rushui/CHANGELOG.md", "utf8");
  const notes = text
    .split(/^## /m)
    .slice(1)
    .filter((entry) => entry.startsWith(`${version.slice(1)}.`));
  return notes.length ? (
    <Markdown>{notes.map((note) => `## ${note}`).join("\n")}</Markdown>
  ) : (
    <p>No published releases yet. Release notes will appear here with the first npm release.</p>
  );
}

const Install = () =>
  release === "0.0.0" ? (
    <p>
      This is a workspace preview. From the repository root, run <code>pnpm install</code> and{" "}
      <code>pnpm dev</code> to try RushUI before its first npm release.
    </p>
  ) : (
    <pre className="command">
      <code>{install}</code>
      <CopyCode code={install} />
    </pre>
  );
function NextSteps() {
  return (
    <div className="steps">
      <Link className="rush-control" href="/docs/v0/installation">
        Get started
      </Link>
      <Link className="rush-control" href="/docs/v0/components/button">
        Browse components
      </Link>
    </div>
  );
}
function ExamplePreview({
  name,
  scene = false,
  ground = false,
  children,
}: {
  name: string;
  /** A full app scene: drops the centred demo stage for plain padding. */
  scene?: boolean;
  /** Sets the stage on the page background, for parts drawn as surfaces on a page. */
  ground?: boolean;
  children: React.ReactNode;
}) {
  if (!/^[a-z-]+$/.test(name)) throw new Error("Invalid example name");
  const code = readFileSync(`examples/v0/${name}.tsx`, "utf8");
  return (
    <Preview code={code}>
      <div
        className={`${scene ? "p-3 sm:p-6" : "primitive-demo"}${ground ? " bg-rush-background" : ""}`}
      >
        {children}
      </div>
    </Preview>
  );
}
export const v0Components = {
  ExamplePreview,
  Demo,
  Changelog,
  Install,
  NextSteps,
  ThemeStudio,
  ColourCard,
  ApiReference,
  Import,
  Keyboard,
  StateSpecimen,
  FocusPair,
  MenuPair,
  SelectedPair,
  DensitySizes,
  MotionTimings,
  TypeSpecimen,
  ErrorPair,
  SubmitPair,
  EmptyPair,
  OpenPlacePair,
  StationPair,
};
