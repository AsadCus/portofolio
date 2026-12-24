# Portfolio

The portfolio of Asad Baqir Baozhi, at [asad.nterco.id](https://asad.nterco.id). Built with Astro and TypeScript, in English (`/`) and Indonesian (`/id/`).

## Run it

```bash
npm install
npm run dev
```

`npm run build` type-checks and writes the static site to `dist/`.

## Where things are

| Path | What it holds |
| --- | --- |
| `src/data/` | All text: profile, experience, projects, library. Every string needs both languages, or the type check fails. |
| `src/components/`, `src/layouts/` | The home, library and CV pages |
| `src/artifacts/` | Standalone HTML pages for each project and study module, kept as exported |
| `src/lib/artifact.ts` | Turns those pages into pages of this site at build time |
| `public/<slug>/` | Images for each project page |

## Add a project

1. Put its page in `src/artifacts/<slug>.html` and its images in `public/<slug>/`.
2. Add an entry to `src/data/projects.ts`. Set `featured: true` to show it on the landing page too.

It then appears on the Projects page and gets its own address at `/<slug>/`.

## Update a study module

The modules in the Library are exports of Claude artifacts. `src/data/library.ts` records the artifact and version behind each one.

1. If the artifact has a newer version, replace `src/artifacts/<slug>.html` with its current `index.html`, unedited.
2. Set the new `version` in `src/data/library.ts`.
3. Run `npm run build`. It fails if the module changed in a way the site can't adapt.

## Update the CV

Edit `src/data/`, build, open `/cv/` and `/id/cv/`, and print each to PDF over the files in `public/`.
