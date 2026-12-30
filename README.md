# Projects

One list of projects for both sites:

- **[owl-media.co.uk](https://owl-media.co.uk)** ([Owl-Media-Web](https://github.com/Owl-Media/Owl-Media-Web))
- **[richhowell.com](https://richhowell.com)** ([RichFolio](https://github.com/rich-howell/RichFolio))

Each site downloads the latest `main` of this repository when it builds. A push to `main` rebuilds both sites (see [`deploy-sites.yml`](.github/workflows/deploy-sites.yml)).

## Layout

```
projects/
  cruise-buddy/
    project.md     front matter, plus an optional write-up below it
    icon.png       square icon or logo
    cover.png      wide card artwork (Owl Media)
```

The folder name is the project's id, and becomes its URL on richhowell.com (`/projects/<folder>`) when the file has a write-up.

## project.md

```yaml
---
title: Cruise Buddy
summary: Cruise management for trips, ports, documents, and sail-day readiness.
category: Travel                # small label above the title
icon: ./icon.png
cover: ./cover.png
coverAlt: Cruise Buddy app cover
url: https://cruise-buddy.app
repo: owner/name                # GitHub, optional
licence: MIT                    # shown on Owl Media open-source cards
technologies: [Swift, SwiftUI]
status: live                    # live | coming-soon (adds the "Coming soon" ribbon) | archived
published: true                 # false hides it on every site, the file stays here
sites:
  owl:       { section: apps, order: 8, hero: main }
  richfolio: { group: apps, order: 17, featured: true }
---
Optional write-up. On richhowell.com it gets its own project page.
```

A project appears on a site **only when it has an entry under `sites`** for it. Leave `owl` out to keep a project off owl-media.co.uk, for example.

| Site | Fields |
| --- | --- |
| `owl` | `section` (`apps`, `applications`, `tools`, `open-source`), `order`, `hero` (`main` or `side`), `action` (button text), `published` |
| `richfolio` | `group` (`personal`, `apps`, `applications`, `tools`, `open-source`), `order`, `featured`, `published` |

Both also accept `category`, `summary` and `url` to override the shared value on that site. The full schema is in [`scripts/schema.mjs`](scripts/schema.mjs).

On Owl Media, links to `https://owl-media.co.uk/...` are written as relative links. The `applications` and `tools` sections appear only when they contain a published project.

## Hiding a project

- Everywhere: `published: false`
- On one site: `sites.owl.published: false` (or remove that site's entry)

## Checking changes

```sh
npm install
npm run validate
```

The same check runs on every pull request and before each deploy.

## Previewing a site against local changes

Both sites read `PROJECTS_DIR` before downloading anything:

```sh
PROJECTS_DIR=../projects npm run dev
```

## Deploy secrets

Coolify is only reachable over Tailscale, so [`deploy-sites.yml`](.github/workflows/deploy-sites.yml) joins the tailnet as an ephemeral node tagged `tag:ci` and then calls the Coolify API. It needs these repository secrets:

| Secret | Value |
| --- | --- |
| `TS_OAUTH_CLIENT_ID`, `TS_OAUTH_SECRET` | A Tailscale OAuth client with the Auth Keys (write) scope and tag `tag:ci` |
| `COOLIFY_URL` | Coolify's address on the tailnet, e.g. `http://100.79.196.36:8000` |
| `COOLIFY_TOKEN` | A Coolify API token with the deploy permission |
