# Authority Is Not Competence — React

A responsive standalone philosophical essay, built with React, Vite and CSS.

## Run locally

Use Node.js 20 or newer. Open the extracted folder in VS Code, then run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

The production website is in `dist/`. For static hosting, upload the build output (not the unbuilt source).

## Project structure

- src/App.jsx — layout, header, contents, and React state effects
- src/Article.jsx — full original article
- src/main.jsx — React entry point
- src/style.css — responsive styling and light/dark theme
- public/favicon.png — site icon

No API, backend, database, or share buttons. The article's wording is unchanged.
