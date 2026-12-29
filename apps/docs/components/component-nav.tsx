"use client";
import { useStrokeGlide } from "@durnir/runic";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

type Entry = { title: string; url: string };
type Group = { title: string; links: Entry[] };

/** The sidebar of a section folder, such as Components, in its frontmatter groups. */
export function ComponentNav({
  title,
  groups,
  url,
}: {
  title: string;
  groups: Group[];
  url: string;
}) {
  const router = useRouter();
  const glide = useStrokeGlide("a");
  const active = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    const link = active.current;
    if (link?.getAttribute("href") === url && link.offsetHeight) {
      link.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  }, [url]);
  return (
    <nav ref={glide} className="component-nav" aria-label={title}>
      <select
        className="runic-control runic-input"
        aria-label={`Browse ${title.toLowerCase()}`}
        value={url}
        onChange={(event) => router.push(event.target.value)}
      >
        {groups.map((group) => {
          const options = group.links.map((link) => (
            <option key={link.url} value={link.url}>
              {link.title}
            </option>
          ));
          return group.title ? (
            <optgroup key={group.title} label={group.title}>
              {options}
            </optgroup>
          ) : (
            options
          );
        })}
      </select>
      {groups.map(({ title, links }) => (
        <div key={title}>
          {title && <h2 className="micro">{title}</h2>}
          {links.map((link) => (
            <Link
              className="runic-row"
              key={link.url}
              href={link.url}
              ref={url === link.url ? active : undefined}
              aria-current={url === link.url ? "page" : undefined}
            >
              {link.title}
            </Link>
          ))}
        </div>
      ))}
    </nav>
  );
}
