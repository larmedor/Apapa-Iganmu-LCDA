# Deployment Guide

## Vercel

Import the repository in Vercel and use these project settings:

- Framework Preset: `Vite`
- Build Command: `npm run build`
- Output Directory: `dist`
- Install Command: `npm install`

The included `vercel.json` rewrites application routes to `index.html`, allowing React Router pages to load directly.

The same file defines security headers. Verify the deployed response rather than assuming local build output verifies headers.

## Netlify

The included `netlify.toml` enables client-side route fallback. Set the build command to `npm run build` and publish directory to `dist`.

## Domain

When the official deployment domain is confirmed, replace the sitemap domain and add canonical metadata.
