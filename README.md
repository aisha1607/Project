# HollyShop (Vite + React)

This project is ready for Vercel deployment.

## Local run

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Deploy to Vercel

1. Import this repository in Vercel.
2. Build command: `npm run build`
3. Output directory: `dist`
4. Framework preset: `Vite`
5. Optionally add environment variables from `.env.example`.
6. Click `Deploy`.

## What is configured

- `vercel.json` with SPA rewrite `/(.*) -> /index.html` for `react-router-dom` (`BrowserRouter`).
- `.env.example` with:
  - `VITE_PRODUCTS_API`
  - `VITE_ORDERS_API`
- `package.json` with `engines.node >= 20`.

If env vars are not set in Vercel, fallback URLs from `src/api/productApi.js` and `src/api/orderApi.js` are used.
