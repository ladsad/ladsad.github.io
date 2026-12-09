# ladsad.github.io

Editorial Technical Monograph portfolio for **Shaurya Kumar**, built with Next.js (App Router, static export), TypeScript, Tailwind CSS, `cmdk`, `@radix-ui/react-dialog`, and `motion`.

## Development

```bash
npm ci
npm run typecheck
npm run dev
```

## Static Build & GitHub Pages Deployment

```bash
npm run build
```

Static assets are exported to `out/` (with `public/.nojekyll` and `public/resume.pdf`). Pushes to `main` automatically build and deploy `out/` via `.github/workflows/deploy.yml`.

## Legacy Redirect (`dos-portfolio`)

Drop `dos-portfolio-redirect/index.html` into the root of the legacy `dos-portfolio` repository to redirect visitors cleanly to `https://ladsad.github.io/`.
