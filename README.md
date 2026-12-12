# AI Tools Guide — دليل أدوات الذكاء الاصطناعي

**Live demo:** https://mohamedashraf-web.github.io/ai-tools-guide-ar/

An Arabic-first, RTL landing page that lists well-known AI tools and helps a reader pick one without getting lost. React + hand-written CSS, no UI library, no framework theme.

![Screenshot](./screenshot.png)

## What this project demonstrates

**Layout and responsive craft.** One mobile-first page that holds from 320px to desktop. The grid, spacing and type scale are built with CSS Grid and `clamp()` instead of a pile of breakpoints, and the card grid reflows on its own.

**RTL as a first-class concern.** The document is `dir="rtl"`, the CSS uses logical properties (`margin-inline`, `padding-inline`), and Latin tool names and domains are isolated with `<bdi>` so they don't break the Arabic line. That is the part most tutorials skip.

**Real interaction with accessible states.** Category chips filter the list with `aria-pressed`, a live count announces the result (`aria-live="polite"`), and the FAQ uses native `<details>`/`<summary>` accordions.

**Touch and keyboard care.** 44px minimum hit targets, visible `:focus-visible` outlines, semantic landmarks (`header`, `section`, `footer`), and `lang="ar"` on the root.

## Content

Eight real tools (ChatGPT, Claude, Perplexity, Gamma, Canva, Notion, Fireflies, Grammarly), each with one line on what it does and one line on who it suits. Plus three reader profiles ("student", "content creator", "office worker") and a four-question FAQ. No placeholder text, and every outbound link points at the tool's real site.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build into dist/
npm run preview  # serve the production build
```

Node 18 or newer. No environment variables, no backend.

## Structure

```
index.html
src/main.tsx      mount the app
src/App.tsx       page + filter state, data lives at the top of the file
src/style.css     all styles, mobile-first
```
