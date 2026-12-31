import { loader } from "fumadocs-core/source";
import { pageSchema } from "fumadocs-core/source/schema";
import { defineDocs } from "fumadocs-mdx/macro";
import { z } from "zod";
import { version } from "../../../packages/rushui/package.json";

/**
 * Sidebar groups, in order. Pages in a section folder, such as components/,
 * set one with `group` in their frontmatter. Kept here because Fumadocs loads
 * this file in Node, where it can only import packages and JSON.
 */
export const groups = [
  "Actions",
  "Forms",
  "Navigation",
  "Disclosure",
  "Overlays",
  "Feedback",
  "Data display",
  "Rosters and schedules",
] as const;

const v0 = defineDocs({
  dir: "content/docs/v0",
  docs: {
    schema: pageSchema.extend({
      group: z.enum(groups).optional(),
    }),
  },
});

export const versions = {
  v0: loader(v0.toFumadocsSource(), { baseUrl: "/docs/v0" }),
};
export type Version = keyof typeof versions;
export const current = `v${version.split(".")[0]}`;
if (!Object.hasOwn(versions, current)) throw new Error(`Missing documentation for ${current}`);
export function isVersion(value: string): value is Version {
  return Object.hasOwn(versions, value);
}
export const release = version;
