# my-portfolio

Personal site for Mayur Patel. React 19 on Vite, plain JavaScript (JSX in `.js` files), CSS Modules.

## Scripts

```sh
npm install
npm run dev       # local dev server
npm run build     # production build in dist/
npm run preview   # serve the build
npm run lint      # ESLint, zero warnings allowed
npm run format    # Prettier (default config)
```

Copy `.env.example` to `.env` and set `VITE_SITE_URL` before deploying. It feeds the canonical link, Open Graph tags, `sitemap.xml` and `robots.txt`.

## Where things live

| Change                                         | File                                         |
| ---------------------------------------------- | -------------------------------------------- |
| Text, jobs, projects, skills, links            | `src/data/`                                  |
| Colours, fonts, spacing, grid, motion          | `src/styles/tokens.css`                      |
| Breakpoints                                    | `src/styles/breakpoints.css`                 |
| Feature flags (theme toggle, motion, terminal) | `src/config/features.js`                     |
| Default theme (dark)                           | `src/constants/theme.js`                     |
| Terminal commands                              | `src/data/terminal.js`                       |
| Icons                                          | `src/components/ui/iconPaths.js`             |
| Hero wave tuning                               | `WAVE` in `src/constants/animation.js`       |
| Site metadata                                  | `src/config/site.js`, `src/constants/seo.js` |
| Résumé PDF                                     | `src/assets/resume.pdf`                      |
