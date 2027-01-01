# Alaa Aldeen Al-Haddad — portfolio

Bilingual (English and Arabic) portfolio built with Next.js 15, TypeScript and Tailwind CSS v4, exported as a static site.

## Pages

| Page              | English         | Arabic             |
| ----------------- | --------------- | ------------------ |
| Home              | `/`             | `/ar/`             |
| Mazeed case study | `/work/mazeed/` | `/ar/work/mazeed/` |

## Development

```bash
npm install
npm run dev
```

`npm run build` writes the static site to `out/`.

## Where things live

- `src/content/site.ts`: every word on the site, in both languages, plus contact links. Both languages share one type, so a missing translation is a type error.
- `src/app/globals.css`: colours (light and dark) and type roles, each with its own Arabic metrics.
- `src/app/(en)` and `src/app/(ar)`: separate root layouts, so each language gets the right `lang` and `dir`.
- `src/components`: the pages and their shared frame.
- `public/work`: screenshots and the recording of Mazeed.sa.
- `public/og-en.png`, `public/og-ar.png`: link preview images. Regenerate them if the headline changes.

To update the resume, replace `public/Alaa_AldeenAlHaddad_Resume.pdf` and keep the file name.
