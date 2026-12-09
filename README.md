# Kibo View

Website for Kibo View, a working farm lodge around Kilimanjaro, Tanzania. Guests stay in glamping tents, enjoy food from the garden and can book day trips and weddings. The site is a single homepage with an introduction, an experiences carousel and an FAQ.

## Tech

- [Next.js](https://nextjs.org) (App Router) with React
- Plain CSS in `app/globals.css`
- Fonts (DM Sans and Montserrat) loaded from Google Fonts through a CSS `@import`

Node.js 20.9 or newer is required.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the site. Pages update as you edit files.

Other scripts:

| Command         | What it does                      |
| --------------- | --------------------------------- |
| `npm run build` | Create a production build         |
| `npm run start` | Serve the production build        |
| `npm run lint`  | Run ESLint                        |

## Project structure

```
app/
  layout.js        Root layout, page title and meta description
  page.js          Homepage (server component): hero + FAQ inside <main>
  home-hero.js     Client component: header, navigation, hero and experiences carousel
  faq-section.js   FAQ accordion and FAQPage structured data (JSON-LD)
  faq-data.js      FAQ questions and answers
  globals.css      All site styles
public/            Images and logo
```

## Editing the FAQ

The questions and answers live in `app/faq-data.js`. The visible FAQ and the FAQPage structured data are both built from that one list, so editing it updates both. Answers are written only from facts already on the site; add details such as prices, check-in times or policies there once they are confirmed.

Note that Google stopped showing FAQ rich results in May 2026, so the structured data will not produce a special listing. The visible FAQ text is what helps search. The structured data is optional and can be removed from `app/faq-section.js` without affecting the page.

## Next.js version

This project uses a recent Next.js release whose APIs and conventions may differ from older versions. Before changing framework-level code, read the bundled guides in `node_modules/next/dist/docs/` (see `AGENTS.md`).
