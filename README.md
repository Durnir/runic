# RushUI

RushUI is a React component library for Tailwind CSS v4. The workspace contains one public package, [@durnir/rushui](packages/rushui), and a private [Next.js documentation site](apps/docs) built with Fumadocs Core and MDX.

## Develop

Use Node 24 and the pnpm version in package.json.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [RushUI v0](http://localhost:3000/docs/v0). The development command builds the library before starting the TypeScript, CSS and Next.js watchers.

## Verify

```sh
pnpm check
pnpm typecheck
pnpm test
pnpm build
pnpm --filter @durnir/docs exec playwright install chromium --only-shell
pnpm test:e2e
```

The Playwright suite starts the production build on port 3472. It exercises keyboard and mobile navigation, form controls, overlays, tab panels, reduced motion and axe checks in both themes.

## Versioned documentation

The major version in packages/rushui/package.json determines the destination of / and /docs. The current line is /docs/v0. Minor and patch releases update that line. Each release tag preserves the exact source of its documentation. The site reads release notes from packages/rushui/CHANGELOG.md at build time.

- Write pages in apps/docs/content/docs/v0. Keep copyable examples in apps/docs/examples/v0 and shared documentation components in apps/docs/components/v0. Reference the public package API in examples.
- A page at the root of a version gets its own header tab. A folder, such as components/, becomes a section with one tab, and a sidebar once it holds more than one page. List new folders in apps/docs/lib/sections.ts. Give each page in a folder a `group` in its frontmatter; apps/docs/lib/docs.ts holds the groups in sidebar order and rejects unknown ones. Search uses titles, descriptions, sections and groups from the selected collection.
- Build component pages in this order: Preview, Usage (starting with `<Import module="…" />`), Examples (one `###` and one example file each), API reference (`<ApiReference module="…" />`), Keyboard (`<Keyboard keys={…} />`), Accessibility and Related. The Checkbox page is the reference.
- Build pattern pages in this order: a full example, the rules (one `##` each, with a smaller example or a do and don’t pair where it helps), Accessibility and Related. Do and don’t pairs live in apps/docs/components/v0/patterns.tsx. The Forms page is the reference.
- The API reference is generated. apps/docs/scripts/api.mjs reads every exported component's props from the library's types with the TypeScript API and writes apps/docs/.api/v0.json before `dev` and `build`; run `pnpm --filter @durnir/docs api` to refresh it while the dev server runs. Descriptions and defaults come from JSDoc (`@default`), cva `defaultVariants` and defaults set while destructuring props, so document a new prop with JSDoc in the library source.
- Before v1, preserve v0 by pinning its examples to the last 0.x release using an npm alias with isolated styles, or freeze the rendered examples. Add a v1 collection and component map before bumping the package major. Update the current-version test and retain checks for archived pages.
- Keep each major URL stable. The build rejects a major without a matching collection.

## Releases

Run `pnpm changeset` for a consumer-facing change. Review the generated summary in the PR. The initial changeset proposes 0.1.0. The private docs workspace stays unpublished.

[CI](.github/workflows/ci.yml) runs on PRs and is called by [the release workflow](.github/workflows/release.yml) on main. Release automation stays off until configured. Once enabled, Changesets updates a release PR. Merging that PR runs the publish path. Only a successful npm publication triggers the production deployment of the same checkout. If deployment fails, rerun the failed production job for that release.

### One-time service setup

1. Create one Vercel project for Durnir/rush-ui. Set the root directory to apps/docs, allow source files outside the root and select Node 24. Keep the Git integration for branch previews. [vercel.json](apps/docs/vercel.json) disables automatic Git deployments from main. Keep the public domain off preview builds.
2. Verify control of the @durnir npm scope. Follow the [Changesets first-publish instructions](https://changesets.dev/guide/versioning-and-publishing) for a new package. Configure [npm trusted publishing](https://docs.npmjs.com/trusted-publishers/) for Durnir/rush-ui, release.yml and direct publish permission.
3. Enable GitHub Actions to create release PRs. Set the GitHub Actions variables VERCEL_ORG_ID and VERCEL_PROJECT_ID and the secret VERCEL_TOKEN. Set RUSHUI_RELEASES_ENABLED to true once ready.
4. Check the release PR, including the changelog and package contents. Verify the production URL after publication. Documentation changes between releases remain in previews.

No separate staging project, database or external content service is required.
