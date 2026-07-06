# sai-rahul-ksn.github.io

Personal portfolio — data engineering × geospatial. Live at
**https://sai-rahul-ksn.github.io/**

Built with [Astro](https://astro.build), designed as a dark basemap: graticule grid,
coordinate labels, projects as map layers. The [playground](https://sai-rahul-ksn.github.io/playground/)
runs DuckDB-WASM with the spatial extension against a bundled GeoParquet file, entirely
in the browser.

## Making changes (self-service guide)

All content is plain Markdown or small `.astro` files — edit, preview, publish.

### 1. Edit

| What you want to change | File to edit |
| :--- | :--- |
| Add/edit a blog post | `src/content/writing/<slug>.md` (copy an existing one; update the frontmatter `title`, `description`, `date`, `tags`) |
| Add/edit a project | `src/content/projects/<slug>.md` (frontmatter: `title`, `tagline`, `order`, `kind`, `stack`, `github`, `metrics`) |
| Hero headline / intro | `src/pages/index.astro` |
| About page text / skills | `src/pages/about.astro` |
| Email, social links, footer | `src/layouts/Base.astro` and `src/pages/contact.astro` |
| Resume | Replace `public/resume.pdf` |
| Colors / fonts / spacing | `src/styles/global.css` (design tokens at the top) |

New `.md` files in the content folders become pages automatically — no wiring needed.

### 2. Preview locally

```sh
npm run dev        # opens http://localhost:4321, hot-reloads as you edit
```

### 3. Publish

```sh
git add -A && git commit -m "describe your change" && git push
npm run deploy     # builds and pushes the site live (takes ~1 minute)
```

> Once the GitHub Actions workflow is enabled (requires `gh auth refresh -s workflow`
> once), the `npm run deploy` step becomes unnecessary — every `git push` deploys
> automatically.

## Stack

- **Astro 7** — static output, content collections for projects and writing
- **DuckDB-WASM** + spatial extension — in-browser spatial SQL demo
- **GitHub Pages** — served from the `gh-pages` branch

## Repo layout

- `src/content/projects/*.md` — project case studies
- `src/content/writing/*.md` — blog posts
- `src/pages/` — page templates (home, about, contact, playground, 404)
- `public/resume.pdf` — resume
- `public/data/cities.parquet` — GeoParquet demo data for the playground
