# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Contact form

`/contact` uses `VITE_CONTACT_ENDPOINT` for submissions. When the variable is set, the form
POSTs JSON to that URL and shows an inline success or error message. When it is empty, the form
opens the visitor's mail client with the message pre-filled instead of pretending a backend
received it.

Copy `.env.example` to `.env.local` and set the endpoint to enable real delivery.

## Analytics

The site uses [Vercel Web Analytics](https://vercel.com/docs/analytics) via
`@vercel/analytics`. It is injected by `<Analytics />` in `src/main.jsx` and only sends data on
deployments hosted by Vercel.

To start collecting data:

1. Open the project in the [Vercel dashboard](https://vercel.com/dashboard).
2. Go to **Analytics** and click **Enable**.
3. Redeploy the site.

Visitor counts, page views, top pages, referrers, countries, and devices then appear under the
project's **Analytics** tab.
