import Link from "next/link";
import { notFound } from "next/navigation";
import { ComponentNav } from "@/components/component-nav";

import { Shell } from "@/components/shell";
import { Toc } from "@/components/toc";
import { v0Components } from "@/components/v0/mdx";
import { current, groups, isVersion, versions } from "@/lib/docs";
import { sections } from "@/lib/sections";

type Props = { params: Promise<{ version: string; slug?: string[] }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return Object.entries(versions).flatMap(([version, source]) =>
    source.getPages().map((p) => ({ version, slug: p.slugs })),
  );
}

async function resolve({ params }: Props) {
  const { version, slug = [] } = await params;
  if (!isVersion(version)) notFound();
  const source = versions[version];
  const page = source.getPage(slug);
  if (!page) notFound();
  return { version, source, page };
}
export async function generateMetadata(props: Props) {
  const { version, page } = await resolve(props);
  return { title: `${page.data.title} · RushUI ${version}`, description: page.data.description };
}

const components = { v0: v0Components };
const sectionRank = (slug: string) => sections.findIndex((s) => s.slug === slug);
const groupRank = (group: string | null) =>
  group ? (groups as readonly string[]).indexOf(group) : -1;
export default async function Page(props: Props) {
  const { version, source, page } = await resolve(props);

  const pages = source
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
  const selected = pages.find((p) => p.url === page.url);
  const folder = selected?.folder ?? null;
  const siblings = pages.filter((p) => p.folder === folder);
  // A folder with a single page, such as a new section, needs no sidebar yet.
  const sidebar =
    folder && siblings.length > 1
      ? Object.entries(Object.groupBy(siblings, (p) => p.group ?? "")).map(
          ([title, links = []]) => ({
            title,
            links: links.map((p) => ({ title: p.title, url: p.url })),
          }),
        )
      : [];
  const { toc } = await page.data.load();
  const Body = page.data.body;

  return (
    <div className="frame">
      <Shell
        pages={pages}
        url={page.url}
        versions={Object.keys(versions)}
        current={current}
        version={version}
      />
      <main id="content" className={sidebar.length ? "component-layout" : undefined}>
        {sidebar.length > 0 && (
          <ComponentNav title={selected?.section ?? ""} groups={sidebar} url={page.url} />
        )}
        <div className="document">
          {version !== current && (
            <p>
              Archived documentation. <Link href="/docs">Read the latest version</Link>.
            </p>
          )}
          <div className="page-heading">
            <h1>{page.data.title}</h1>
            <p>{page.data.description}</p>
          </div>
          <div className="columns">
            <article>
              <Body components={components[version]} />
            </article>
            {toc.length > 0 && <Toc items={toc.map(({ url, title }) => ({ url, title }))} />}
          </div>
        </div>
      </main>
    </div>
  );
}
