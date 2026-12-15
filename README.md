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

| Change                                           | File                                                  |
| ------------------------------------------------ | ----------------------------------------------------- |
| Text, jobs, projects, skills, links              | `src/data/`                                           |
| Colours, fonts, spacing, grid, motion            | `src/styles/tokens.css`                               |
| Breakpoints                                      | `src/styles/breakpoints.css`                          |
| Feature flags (theme toggle, motion, team radio) | `src/config/features.js`                              |
| Default theme (night race)                       | `src/constants/theme.js`                              |
| Team radio calls                                 | `src/data/radio.js`                                   |
| Hobbies                                          | `src/data/hobbies.js`                                 |
| Icons                                            | `src/components/ui/iconPaths.js`                      |
| Start lights, lap speed, radio line timing       | `src/constants/animation.js`, `src/styles/tokens.css` |
| Circuit shape                                    | `src/constants/circuit.js`                            |
| Site metadata                                    | `src/config/site.js`, `src/constants/seo.js`          |
| Résumé PDF                                       | `src/assets/resume.pdf`                               |
