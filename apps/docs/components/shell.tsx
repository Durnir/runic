"use client";
import { useTileGlide } from "@durnir/rushui";
import {
  IconChevronDown,
  IconCommand,
  IconMenu2,
  IconMoon,
  IconSearch,
  IconSun,
  IconX,
} from "@tabler/icons-react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";
import { ColourChoices, ColourMenu } from "./colour-picker";
import { LINK_MARK, PageLink } from "./page-link";

type Entry = {
  url: string;
  title: string;
  description?: string;
  /** The page's top-level section, such as Components. */
  section: string;
  /** The section folder, or null for a page at the root of the version. */
  folder: string | null;
  /** The sidebar group inside a section folder. */
  group: string | null;
  slug: string;
};
export function Shell({
  pages,
  url,
  version,
  versions,
  current,
}: {
  pages: Entry[];
  url: string;
  version: string;
  versions: string[];
  current: string;
}) {
  const { resolvedTheme, setTheme } = useTheme();
  const dialog = useRef<HTMLDialogElement>(null);
  const drawer = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [open, toggle] = useState(false);
  const sentinel = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const marker = sentinel.current;
    if (!marker) return;
    const observer = new IntersectionObserver(([e]) => setScrolled(!e.isIntersecting));
    observer.observe(marker);
    return () => observer.disconnect();
  }, []);
  const picker = useRef<HTMLDivElement>(null);
  useEffect(() => {
    function keys(e: KeyboardEvent) {
      if (e.key === "Escape") toggle(false);
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        drawer.current?.close();
        dialog.current?.showModal();
      }
    }
    function outside(e: Event) {
      if (!picker.current?.contains(e.target as Node)) toggle(false);
    }
    document.addEventListener("keydown", keys);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("keydown", keys);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, []);
  const glide = useTileGlide("a", { mark: LINK_MARK });
  const base = `/docs/${version}`;
  // One tab per root page, and one per section folder linking to its first page.
  const tabs = pages.filter(
    (p, i) => !p.folder || pages.findIndex((q) => q.folder === p.folder) === i,
  );
  const nav = (
    <nav ref={glide} aria-label="Documentation">
      {tabs.map((p) => {
        const active = p.folder ? url.startsWith(`${base}/${p.folder}/`) : url === p.url;
        return (
          <PageLink
            key={p.url}
            href={p.url}
            aria-current={active ? "page" : undefined}
            onClick={() => drawer.current?.close()}
          >
            {p.folder ? p.section : p.title}
          </PageLink>
        );
      })}
    </nav>
  );
  const results = pages.filter((p) =>
    [p.title, p.description, p.section, p.group]
      .join(" ")
      .toLowerCase()
      .includes(query.toLowerCase().trim()),
  );
  return (
    <>
      <a href="#content" className="skip">
        Skip to content
      </a>
      <div className="sentinel" ref={sentinel} />
      <header data-scrolled={scrolled}>
        <div className="bar">
          <div className="identity">
            <Link className="brand rush-control" translate="no" href={base}>
              <span className="brand-mark" aria-hidden="true" />
              <span>RushUI</span>
            </Link>
            <div className="picker" ref={picker}>
              <button
                type="button"
                aria-expanded={open}
                className="rush-control"
                aria-label={`Docs version ${version}`}
                onClick={() => toggle(!open)}
              >
                {version}
                <span className="nested-lead">
                  <IconChevronDown aria-hidden="true" />
                </span>
              </button>
              {open && (
                <div className="versions">
                  {versions.map((v) => (
                    <PageLink
                      key={v}
                      href={`/docs/${v}`}
                      aria-current={v === version ? "true" : undefined}
                      onClick={() => toggle(false)}
                    >
                      {v} {v === current ? "(current)" : "(archived)"}
                    </PageLink>
                  ))}
                </div>
              )}
            </div>
          </div>
          {nav}
          <div className="utilities">
            <button
              type="button"
              className="search rush-control"
              aria-label="Search docs"
              aria-keyshortcuts="Meta+k Control+k"
              onClick={() => dialog.current?.showModal()}
            >
              <IconSearch aria-hidden="true" />
              <span>Search</span>
              <kbd className="nested-lead">
                <IconCommand aria-hidden="true" size={12} />
              </kbd>
            </button>
            <a
              className="rush-control icon github"
              href="https://github.com/Durnir/rush-ui"
              aria-label="RushUI on GitHub"
            >
              <span className="sr-only">RushUI on GitHub</span>
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 1a11 11 0 0 0-3.48 21.44c.55.1.75-.24.75-.53v-2.05c-3.06.67-3.7-1.3-3.7-1.3-.5-1.28-1.23-1.62-1.23-1.62-1-.68.08-.67.08-.67 1.1.08 1.68 1.13 1.68 1.13.98 1.68 2.58 1.2 3.21.92.1-.71.38-1.2.7-1.48-2.44-.28-5.01-1.22-5.01-5.44 0-1.2.43-2.18 1.13-2.95-.11-.28-.49-1.4.11-2.91 0 0 .92-.3 3.02 1.13a10.45 10.45 0 0 1 5.5 0c2.1-1.43 3.02-1.13 3.02-1.13.6 1.51.22 2.63.11 2.91.7.77 1.13 1.75 1.13 2.95 0 4.23-2.57 5.16-5.02 5.43.39.34.74 1.01.74 2.04v3.04c0 .3.2.64.75.53A11 11 0 0 0 12 1Z" />
              </svg>
            </a>
            <ColourMenu />
            <button
              className="rush-control icon theme"
              type="button"
              aria-label="Toggle theme"
              onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            >
              <IconSun aria-hidden="true" />
              <IconMoon aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Open navigation"
              className="mobile icon rush-control"
              onClick={() => drawer.current?.showModal()}
            >
              <IconMenu2 aria-hidden="true" />
            </button>
          </div>{" "}
        </div>
      </header>

      <dialog className="drawer" aria-label="Navigation" ref={drawer}>
        <button
          aria-label="Close navigation"
          type="button"
          className="rush-control icon"
          onClick={() => drawer.current?.close()}
        >
          <IconX aria-hidden="true" />
        </button>
        {nav}
        <ColourChoices />
        <a className="repo rush-control rush-tile" href="https://github.com/Durnir/rush-ui">
          RushUI on GitHub
        </a>
      </dialog>
      <dialog
        className="find"
        ref={dialog}
        aria-label="Search documentation"
        onClose={() => setQuery("")}
      >
        <div className="find-field">
          <IconSearch aria-hidden="true" />
          <input
            className="rush-control rush-input"
            type="search"
            name="q"
            autoComplete="off"
            aria-label="Search pages"
            placeholder={`Search ${version} docs, e.g. Button…`}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            type="button"
            className="rush-control icon"
            aria-label="Close search"
            onClick={() => dialog.current?.close()}
          >
            <IconX aria-hidden="true" />
          </button>
        </div>
        <div className="results">
          {results.map((p) => (
            <Link
              className="rush-control rush-tile"
              key={p.url}
              href={p.url}
              onClick={() => dialog.current?.close()}
            >
              {p.title}
              <small>{p.group ?? p.section}</small>
            </Link>
          ))}
          {!results.length && <p role="status">No pages found. Try “Button” or “Theming”.</p>}
        </div>
      </dialog>
    </>
  );
}
