# James Adrian W. Dysangco · Portfolio

Personal portfolio of James Adrian W. Dysangco (Adi), a BS Information Technology student at La Consolacion University of the Philippines. A small, fast static site built with React, Vite and Tailwind CSS.

## Sections

Home · Projects · Skills · About Me · Achievements · Contact

## Getting started

```sh
npm install
npm run dev      # http://localhost:3000
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Editing content

Almost all text lives in `src/data/config.json`:

| Key | What it does |
| --- | --- |
| `name`, `greeting`, `job`, `intro` | Hero: full name (page title, footer), heading, tagline, intro line |
| `email`, `phone`, `phoneTel`, `location` | Contact details |
| `emailSubject`, `emailBody` | Prefilled text for the "Let's Talk" Gmail link |
| `social` | Social icons (`SiGithub`, `SiLinkedin`, `SiFacebook`) and links |
| `projects` | Project cards: name, thumbnail, full image, alt text, year, stack tags, dither colors. Optional `link` and `repo` add Live / Code buttons |
| `achievements` | Achievement cards: same shape as projects, `meta` is the issuer and date |
| `skillsIntro`, `skills` | Skills section; `brands` must match keys in `src/lib/tech-icons.js` |
| `about`, `timeline` | About Me paragraphs and the year-by-year timeline |
| `contactNote` | Line shown under the contact details |

Images live in `public/projects/` and `public/achievements/` (a `-thumb.webp` for the card and a full-size `.webp` for the viewer).

## Deployment

Deploy to Vercel (or any static host). `vercel.json` rewrites every path to `index.html` so the custom 404 page works.
