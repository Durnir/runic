import Link from "next/link";
import { notFound } from "next/navigation";
import { ComponentNav } from "@/components/component-nav";

import { Shell } from "@/components/shell";
import { v0Components } from "@/components/v0/mdx";
import { current, isVersion, versions } from "@/lib/docs";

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
  return { title: `${page.data.title} · Runic ${version}`, description: page.data.description };
}

const components = { v0: v0Components };
const order = ["", "installation", "theming", "components", "changelog"];
function rank(slug: string) {
  return order.indexOf(slug.split("/")[0]);
}
export default async function Page(props: Props) {
  const { version, source, page } = await resolve(props);

  const pages = source
    .getPages()
    .map((p) => {
      const slug = p.slugs.join("/");
      const group = slug.startsWith("components/")
        ? "Components"
        : slug === "changelog"
          ? "Releases"
          : "Getting started";
      return { group, slug, title: p.data.title, url: p.url, description: p.data.description };
    })
    .sort((a, b) => rank(a.slug) - rank(b.slug) || a.title.localeCompare(b.title));
  const selected = pages.find((p) => p.url === page.url);
  const isComponent = selected?.group === "Components";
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
      <main id="content" className={isComponent ? "component-layout" : undefined}>
        {isComponent && (
          <ComponentNav pages={pages.filter((p) => p.group === "Components")} url={page.url} />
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
            {toc.length > 0 && (
              <aside className="toc" aria-label="On this page">
                <h2 className="micro">On this page</h2>
                {toc.map((item) => (
                  <a href={item.url} key={item.url}>
                    {item.title}
                  </a>
                ))}
              </aside>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
