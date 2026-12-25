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
| `src/artifacts/` | Standalone HTML pages. Project pages are edited here; study modules stay exactly as exported |
| `src/lib/artifact.ts` | Turns those pages into pages of this site at build time, with a link back and a link to the next project |
| `public/<slug>/` | Images for each project page |
| `.github/workflows/deploy.yml` | Builds every push to `main` and uploads `dist/` to the server when the repository variable `DEPLOY_ENABLED` is `true` |

## Add a project

1. Put its page in `src/artifacts/<slug>.html`. It needs plain `<head>` and `<body>` tags, both languages, and `id="try"` on the part people can play with.
2. Put its images in `public/<slug>/img/`, including `card-phone.jpg`: a 4:3 crop that stays readable on a phone. Screenshots only show made-up data.
3. Add an entry to `src/data/projects.ts`. `action` is the label of the button that opens the page at `#try`. Set `featured: true` to show it on the landing page too.

It then appears on the Projects page and gets its own address at `/<slug>/`. The link to the next project follows the order of that file.

## Update a study module

The modules in the Library are exports of Claude artifacts. `src/data/library.ts` records the artifact and version behind each one.

1. If the artifact has a newer version, replace `src/artifacts/<slug>.html` with its current `index.html`, unedited.
2. Set the new `version` in `src/data/library.ts`.
3. Run `npm run build`. It fails if the module changed in a way the site can't adapt.

A new module also needs its slug in one of the `shelves` in the same file. Without one it lands on the last shelf.

## Update the CV

Edit `src/data/`, build, open `/cv/` and `/id/cv/`, and print each to PDF over the files in `public/`: A4, one page per language. The page sets its own margins.
