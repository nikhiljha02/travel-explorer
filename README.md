# React + Vite

## Destination photos

The AI returns an Unsplash search phrase for each generated destination. The app
uses it through the server-side `/api/unsplash-photo` function and displays the
Unsplash-hosted image with photographer attribution.

Set `UNSPLASH_ACCESS_KEY` as an environment variable in the Vercel project. For
local Vite development, add it to `.env` using the same unprefixed name (see
`.env.example`). Do not use a `VITE_` prefix; the key must stay server-side.

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
