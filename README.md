# sai-rahul-ksn.github.io

Personal portfolio — data engineering × geospatial.

Built with [Astro](https://astro.build), designed as a dark basemap: graticule grid,
coordinate labels, projects as map layers. The [playground](https://sai-rahul-ksn.github.io/playground/)
runs DuckDB-WASM with the spatial extension against a bundled GeoParquet file, entirely
in the browser.

## Stack

- **Astro 7** — static output, content collections for projects and writing
- **DuckDB-WASM** + spatial extension — in-browser spatial SQL demo
- **GitHub Pages** — deployed via Actions on every push to `main`

## Develop

```sh
npm install
npm run dev        # localhost:4321
npm run build      # static build to ./dist
```

## Content

- `src/content/projects/*.md` — project case studies
- `src/content/writing/*.md` — blog posts
- `public/resume.pdf` — resume
- `public/data/cities.parquet` — GeoParquet demo data for the playground
