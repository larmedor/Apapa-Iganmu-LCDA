# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
# Apapa-Iganmu LCDA Digital Platform

A premium, responsive institutional frontend for Apapa-Iganmu Local Council Development Area.

## Technology

- React 19
- Vite
- React Router
- Lucide React
- Framer Motion
- Structured JavaScript content

## Development

```powershell
npm install
npm run dev
```

## Production

```powershell
npm run build
npm run preview
```

The deployable static output is generated in `dist/`.

## Content

Editorial and institutional content is maintained in `src/data.js`. Current details sourced from the existing official website are labelled for confirmation where official verification is not complete.

## Security and deployment

- Vercel SPA rewrites and security headers are configured in `vercel.json`.
- The production domain and canonical URLs must be confirmed before formal launch.
- See `docs/SECURITY.md` for the security review and outstanding risks.
