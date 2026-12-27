"use client";
import { useStrokeGlide } from "@durnir/runic";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

type Entry = { title: string; url: string; slug: string };
const forms = new Set([
  "button",
  "checkbox",
  "combobox",
  "input",
  "label",
  "radio-group",
  "select",
  "slider",
  "switch",
  "textarea",
  "toggle",
  "toggle-group",
]);
const overlays = new Set([
  "alert-dialog",
  "dialog",
  "dropdown-menu",
  "popover",
  "sheet",
  "tooltip",
]);

const navigation = new Set(["accordion", "breadcrumb", "collapsible", "pagination", "tabs"]);
export function ComponentNav({ pages, url }: { pages: Entry[]; url: string }) {
  const router = useRouter();
  const glide = useStrokeGlide("a");
  const active = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    const link = active.current;
    if (link?.getAttribute("href") === url && link.offsetHeight) {
      link.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  }, [url]);
  const groups: Record<string, Entry[]> = { Forms: [], Navigation: [], Overlays: [], Display: [] };
  for (const page of pages) {
    const name = page.slug.slice("components/".length);
    groups[
      forms.has(name)
        ? "Forms"
        : navigation.has(name)
          ? "Navigation"
          : overlays.has(name)
            ? "Overlays"
            : "Display"
    ].push(page);
  }
  return (
    <nav ref={glide} className="component-nav" aria-label="Components">
      <select
        className="runic-control runic-input"
        aria-label="Browse components"
        value={url}
        onChange={(event) => router.push(event.target.value)}
      >
        {Object.entries(groups).map(([title, links]) => (
          <optgroup key={title} label={title}>
            {links.map((link) => (
              <option key={link.url} value={link.url}>
                {link.title}
              </option>
            ))}
          </optgroup>
        ))}
      </select>
      {Object.entries(groups).map(([title, links]) => (
        <div key={title}>
          <h2 className="micro">{title}</h2>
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
