/**
 * Top-level pages and section folders, in navigation order. A page at the root
 * of a version gets its own tab. A folder becomes a section with one tab and a
 * sidebar, listed here before it has pages so its place is decided up front.
 * Search shows `label`, or the title, beside each result.
 */
export const sections: readonly { slug: string; title: string; label?: string }[] = [
  { slug: "", title: "Introduction", label: "Getting started" },
  { slug: "installation", title: "Installation", label: "Getting started" },
  { slug: "theming", title: "Theming", label: "Getting started" },
  { slug: "foundations", title: "Foundations" },
  { slug: "components", title: "Components" },
  { slug: "patterns", title: "Patterns" },
  { slug: "hooks", title: "Hooks" },
  { slug: "changelog", title: "Changelog", label: "Releases" },
];
