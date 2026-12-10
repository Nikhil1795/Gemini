# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.



Upload to git
git add -A
git add .
git commit -m "Your descriptive commit message"
git push origin main


Push to vercel
vercel login
vercel --prod


## Gemini API key

The Gemini call runs server-side in `api/gemini.js` (a Vercel serverless function) — the key is never sent to the browser.

1. Set `GEMINI_API_KEY` (no `VITE_` prefix) in `.env` for local dev, and in the Vercel project's Environment Variables for deploys.
2. If this project previously had `VITE_GEMINI_API_KEY` set in the Vercel dashboard, remove it and add `GEMINI_API_KEY` instead.
3. Local dev needs the `/api` route served alongside Vite, so use the Vercel CLI instead of plain `vite`:
   ```
   npm i -g vercel
   vercel dev
   ```


1. It can autocorrect the questions/ and understands the broken words
2. It have predefined sysnonyms stored and checks the meaning of each word you enter from the lists
3. It has predefined list of QA set
4. Has the ability to give the answers from predefined list and gemini api
5. Gives the answer in proper readable format
6. It has the feature of speech to text translation and then generates the answers