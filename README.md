# Lamaane — Legal & policies site

Static, production-ready marketing site for **Lamaane** app store disclosures: Privacy Policy, Terms of Service, **child safety standards (CSAE)** at `/child-safety`, account and data deletion guidance, and contact information.

## Stack

- [Vite](https://vite.dev/) + [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) (v4 via `@tailwindcss/vite`)
- [React Router](https://reactrouter.com/) for client-side routes

## Scripts

```bash
npm install
npm run dev      # local development
npm run build    # production build to dist/
npm run preview  # serve dist locally
npm run lint     # ESLint
```

## Environment

Create a `.env` file (see `.env.example`) for production metadata:

- `VITE_SITE_URL` — canonical public site URL **without** a trailing slash (used for Open Graph URLs and `rel="canonical"`).

## Deployment (Vercel)

1. Push the repository to GitHub (or connect your Git provider).
2. In [Vercel](https://vercel.com/), **Add New Project** and import the repo.
3. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
4. Under **Environment Variables**, set `VITE_SITE_URL` to your live URL (e.g. `https://legal.lamaane.app`).
5. After first deploy, update `public/robots.txt` and `public/sitemap.xml` to use the same canonical domain (replace `TODO-legal-site-url.example`), then redeploy.
6. Optional: add a **SPA fallback** so deep links rewrite to `index.html`. For Vercel, a `vercel.json` with `rewrites` to `/index.html` is typical for client-side routing if you ever serve non-root paths from the same host without hash routing. This project uses `BrowserRouter`; Vercel’s default for static Vite apps generally handles client routes when using the same host for assets and HTML—verify `/policy` etc. in production.

## Founder TODOs before launch

Search the codebase and config for `TODO:` and replace placeholders in `src/config/site.ts` (support email, legal entity, governing law, store URLs, production site URL).

## License

Private project for Lamaane; add a license file if you open-source the repo.
