# Kunal Bansal’s personal site

The public home of Kunal Bansal, systems engineer: who he is, what he does, his personal projects, and a short blog of builds and guides. It is a SvelteKit application deployed on Vercel.

Read [the writing guide](VOICE.md) before editing site copy or the résumé.

## Run it

Use the Node version in `.nvmrc`.

```sh
yarn install
yarn dev
```

For a production preview:

```sh
yarn build
yarn preview
```

To look at the production build from another machine on the local network:

```sh
make serve         # builds, then serves on 0.0.0.0:4187
make serve PORT=5000
```

Vite prints the address to open under "Network". Anyone on that network can reach the site while it runs, the contact form included.

Before committing:

```sh
yarn test          # unit tests and checks on the real content
yarn run check     # types (plain `yarn check` is a Yarn built-in and does something else)
yarn lint          # Prettier and ESLint
```

The contact form needs `TODOIST_API_KEY` and `TODOIST_PROJECT_ID`. Copy `.env.example` to `.env` and fill them in. Without them the form tells the visitor to use email.

## The pages

| Address                                   | What it is                                                         | Where its content lives         |
| ----------------------------------------- | ------------------------------------------------------------------ | ------------------------------- |
| `/`                                       | Who he is and what he does, the path so far, personal projects     | `src/routes/+page.svelte`       |
| `/projects`, `/projects/<id>`             | The portfolio, and one page for each project                       | `src/lib/data/projects.js`      |
| `/blog`, `/blog/<slug>`                   | The blog: a few builds and guides, and earlier writing             | `src/lib/posts/*.svx`           |
| `/experience`                             | The résumé, with a chart of the roles over time. It prints as one. | `src/lib/data/experience.js`    |
| `/about`                                  | The person                                                         | `src/routes/about/+page.svelte` |
| `/contact`                                | A form and an email address                                        | `src/lib/server/contact.js`     |
| `/play`                                   | Kunal’s Life Simulator, a small first-person game                  | `src/lib/game/`                 |
| `/rss.xml`, `/sitemap.xml`, `/robots.txt` | Feed and search-engine files, built from the same content          | `src/routes/*/+server.js`       |

Every page except the contact form is built once at deploy time.

## The homepage

The three stories live in `src/routes/+page.svelte`. The interactive figures live in `src/lib/components/home/`. The video timing and Satellite turn test are illustrations. The Alice project page and the article use the recorded measurements in `src/lib/data/microphones.js`. The ad on the Hermes OS page is a simulation with made-up prices. It follows the real limit, approval and pause rules and never contacts a service.

The opening, principles and timeline copy live in `src/lib/data/home.js`. The homepage uses explicit project links so the order and the accompanying demonstrations stay together.

## The game

`/play` is Kunal’s Life Simulator: a three-level first-person shooter where the enemies are things from the job. Home shows a moving preview of it and loads the game’s code only when that preview scrolls into view.

| To change                         | Edit                                                           |
| --------------------------------- | -------------------------------------------------------------- |
| What the game says on a kill      | `src/lib/game/data/lines.js`                                   |
| A map                             | `src/lib/game/data/levels.js` (one character is one cell)      |
| Health, damage, speed, ammunition | `src/lib/game/data/tables.js`                                  |
| How something looks               | `src/lib/game/art/` (the art is drawn in code; no image files) |

`yarn test` plays every map through and fails if one cannot be finished. The game has its own palette and does not use the site’s colour tokens; that is on purpose.

## Generate the résumé PDFs

The Experience and Contact pages open preformatted US Letter and A4 files. The PDFs preserve the page breaks even if a reader’s browser uses another default paper size.

After editing the résumé or its source data, run `yarn resume` with the Playwright Chromium browser installed. This renders the Experience print layout on a temporary local server, checks that the two sheets fit and updates `static/resume.pdf` and `static/resume-a4.pdf`. Include both files with the edit. A normal build serves these files without requiring a browser on the deployment host.

## Add a blog post

Create `src/lib/posts/<slug>.svx`. The file name is the address: `/blog/<slug>`.

```yaml
---
title: 'How to run GitHub Actions on your own hardware'
description: 'One or two sentences. Shown in listings, the feed and share cards.'
date: '2026-08-31'
project: 'enkra'
kind: 'guide'
---
```

| Field            | Required | Meaning                                                                                            |
| ---------------- | -------- | -------------------------------------------------------------------------------------------------- |
| `title`          | yes      | The headline.                                                                                      |
| `description`    | yes      | One or two sentences.                                                                              |
| `kind`           | yes      | `'build'` for a thing that was made, `'guide'` for how to do a thing. It decides the blog section. |
| `date`           | no       | The day the work happened, as `'YYYY-MM-DD'` in quotes. Leave it out when the day is not known.    |
| `project`        | no       | The `id` of a project in `src/lib/data/projects.js`. The post then appears on that project’s page. |
| `featured: true` | no       | Marks the featured post. Exactly one post has it.                                                  |
| `archive: true`  | no       | Earlier writing: kept reachable in a folded list, left out of the feed. Needs no `kind`.           |
| `draft: true`    | no       | For a file in `src/lib/posts/drafts/`. Visible in `yarn dev`, absent from a production build.      |

Write `##` headings for sections. A post with three or more gets a table of contents. To use a component, import it in a `<script>` block at the top of the body, as `src/lib/posts/investigate-first.svx` does.

The blog is meant to stay short: something worth showing, or a guide someone can follow. A day-by-day account of what broke belongs in a draft until it becomes one of those. To publish a draft, move its file from `src/lib/posts/drafts/` up into `src/lib/posts/` and delete its `draft: true` line. The drafts folder is listed in `.gitignore`: drafts stay on the machine they were written on until they are published.

Immertec and Enkra are covered by non-disclosure agreements. Posts and project pages say what you would put on a résumé (roles, dates, outcomes and figures) and leave out how the work was done.

`yarn test` checks every post: the fields above, that its project exists, that links inside it lead somewhere, and that it contains no network addresses.

## Add a project

Add an object to `projects` in `src/lib/data/projects.js`. The typedef at the top of that file describes each field. The homepage stories are curated separately.

## Add a picture to a project

A project's pictures show on its page, and the first one shows beside its name in the lists.

**A photo.** Save it as `media/<project id>/<name>.jpg`, for example `media/alice/bench.jpg`. Use lower-case letters, digits and hyphens in the name. JPEG and PNG work; export a HEIC photo from the phone as JPEG first. Then:

```sh
make images        # writes static/images/projects/<project id>/<name>-<width>.webp
```

The script turns the photo upright, writes it at up to four widths, and leaves out the photo's metadata, so the place it was taken is not published. It also updates `src/lib/data/media.json`, the list of pictures and their sizes.

**A screenshot.** Projects with a screen are photographed by a script:

```sh
make shots                        # every project set up in scripts/media/config.js
make shots PROJECT=lgtm-studio    # one project
```

It serves the project's own files to a headless browser on this machine, saves each screen to `media/<project id>/`, then resizes like `make images`. A capture fails if the text it expects is not on screen, or if the page reports an error. Add a screen by adding a shot to `scripts/media/config.js`. The script needs the other repository checked out beside this one, and the Chromium that Playwright installs (`npx playwright-core@1.64.1 install chromium`).

Then name the picture in the project's `media` list in `src/lib/data/projects.js`, with a description (`alt`) and a caption. `yarn test` fails if a named picture has no files.

Look at every new picture before committing it. The scripts check that a screen rendered, not what is on it. Immertec and Enkra are never captured.

`media/` holds the originals and is not committed. The resized files in `static/images/projects/` are.

## How it is put together

- `design/tokens.css` holds every colour, size, radius and duration. `design/DESIGN.md`, the design contract that explains them, is kept on the owner's machine and is not in the repository.
- `src/app.css` holds the shared classes: layout, type, buttons, status chips, rows, article prose.
- `src/lib/components/` holds the parts used on more than one page.
- `src/lib/utils/posts.js` turns compiled posts into the catalog every listing reads. `src/lib/server/posts.js` loads the files.
- `scripts/media/` photographs and resizes project pictures. `src/lib/components/Picture.svelte` draws one at the size the screen needs.
- `src/lib/utils/heading-ids.js` gives article headings their ids at build time, and `posts.js` computes the same ids for the table of contents. A test keeps the two in agreement.

## What stays out of the repository

`analysis/`, `.claude/` and `.codex/` hold private source material and agent settings. `media/` holds original photos and screenshots. They are ignored by git and must not be committed: the repository is public.
