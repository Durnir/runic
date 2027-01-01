import { groups, type Version, versions } from "./docs";
import { sections } from "./sections";

const sectionRank = (slug: string) => sections.findIndex((s) => s.slug === slug);
const groupRank = (group: string | null) =>
  group ? (groups as readonly string[]).indexOf(group) : -1;

/** A version's pages in navigation order, for the header, the sidebar and search. */
export function listPages(version: Version) {
  return versions[version]
    .getPages()
    .map((p) => {
      const slug = p.slugs.join("/");
      const folder = p.slugs.length > 1 ? p.slugs[0] : null;
      const section = sections.find((s) => s.slug === (folder ?? slug));
      if (!section) throw new Error(`Add "${folder ?? slug}" to lib/sections.ts`);
      return {
        section: section.label ?? section.title,
        folder,
        group: p.data.group ?? null,
        slug,
        title: p.data.title ?? slug,
        url: p.url,
        description: p.data.description,
      };
    })
    .sort(
      (a, b) =>
        sectionRank(a.folder ?? a.slug) - sectionRank(b.folder ?? b.slug) ||
        groupRank(a.group) - groupRank(b.group) ||
        a.title.localeCompare(b.title),
    );
}
