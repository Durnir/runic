import { loader } from "fumadocs-core/source";
import { defineDocs } from "fumadocs-mdx/macro";
import { version } from "../../../packages/runic/package.json";

const v0 = defineDocs({ dir: "content/docs/v0" });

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
