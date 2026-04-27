# ShopZone

React + Vite e-commerce frontend.

## Run Locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Deploy On Vercel

Project already includes `vercel.json` with:

- Vite framework build
- Output directory set to `dist`
- SPA rewrite so all routes (like `/product/1`, `/cart`, `/profile`) open correctly

### Vercel Dashboard Settings

- Framework Preset: `Vite`
- Build Command: `npm run build`
- Output Directory: `dist`
- Install Command: `npm install`

After importing repo in Vercel, deploy directly.
