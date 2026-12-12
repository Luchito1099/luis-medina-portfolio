# Luis Medina — Personal portfolio

**Live:** https://portfolio.conluismz.com (mirror: https://luchito1099.github.io/luis-medina-portfolio/)

React + TypeScript + Tailwind CSS + Framer Motion + Lucide. Single page, Spanish (default) and English. The page opens on the project index; each project has its own case study and a direct link (`#project-id`).

## Run

```bash
npm install
npm run dev      # local development
npm run build    # production build in dist/
npm run preview  # serve the build locally
```

The build uses relative paths, so `dist/` can be hosted on any static host or subfolder.

## Where to edit content

| What | File |
| --- | --- |
| Email, LinkedIn, GitHub, CV link | `src/data/site.ts` |
| Projects, their status and disciplines (filters) | `src/data/projects.ts` |
| "What I do" rows and filter names | `src/data/services.ts` |
| Technology stack | `src/data/stack.ts` |
| Process steps | `src/data/process.ts` |
| Professional experience | `src/data/experience.ts` |
| Interface text in both languages | `src/i18n/translations.ts` |
| Colors, fonts, radius | `tailwind.config.js` |

Content texts are objects with `en` and `es`. Fill both.

## Docker

```bash
docker compose up -d --build   # http://localhost:8080
PORT=3000 docker compose up -d --build   # another port
docker compose down
```

The image builds the site with Node and serves `dist/` with nginx.

### Production (server with Traefik)

```bash
git clone https://github.com/Luchito1099/luis-medina-portfolio.git && cd luis-medina-portfolio
cp .env.example .env   # set the Traefik network, entrypoints and certresolver
docker compose -f docker-compose.yml -f docker-compose.prod.yml up -d --build
```

DNS: an `A` record `portfolio` → the server IP. Traefik issues the HTTPS certificate.

## Deploy

GitHub Pages serves the `gh-pages` branch. To publish changes:

```bash
npm run deploy   # builds and pushes dist/ to gh-pages
```

## Pending content

- [ ] `src/data/site.ts`: add email and LinkedIn (GitHub is set). Empty values hide the link.
- [ ] `src/data/experience.ts`: fill `company` and `start` (empty values are hidden), review responsibilities, add achievements only if you can back them up.
- [ ] `src/data/projects.ts`: confirm each `status` (implemented, prototype or concept) and review the problem and solution texts.
- [ ] CV: copy the PDF to `public/` and set `cvUrl: './luis-medina-cv.pdf'`.

## Contact form

The form has no server. It validates the fields and prepares the message so the visitor can open it
in their email app or copy it. To send directly, connect a form service or your own API in
`onSubmit` inside `src/components/Contact.tsx`.

## Technology logos

The default language is set in `src/i18n/LanguageContext.tsx` (`initialLang`).

The stack section uses text labels. Official logos are trademarks; if you add them, download each one
from its owner's brand page and follow its usage rules.
