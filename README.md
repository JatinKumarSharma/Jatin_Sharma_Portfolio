# Jatin Sharma — AI Portfolio

React + TypeScript + Vite portfolio for AI/data evaluation and agentic engineering work.
Evaluation methodology and versioned results: [EVALUATION_FRAMEWORK.md](./EVALUATION_FRAMEWORK.md).

## Contact submissions

The contact form posts to `/api/contacts`. In production, each submission is stored as a private JSON blob in the connected Vercel Blob store under `portfolio-contacts/<id>.json`. Local development without Blob credentials falls back to the gitignored `data/inbound-contacts.json`.

Required Vercel environment variables:

- `BLOB_STORE_ID` with the managed `VERCEL_OIDC_TOKEN`, or `BLOB_READ_WRITE_TOKEN`
- `PORTFOLIO_CONTACTS_EXPORT_TOKEN` for authenticated `GET /api/contacts` exports via the `x-portfolio-export-token` header

No contact submissions are committed to this repository.

## Development

- Node.js >= 20 (see `.nvmrc`).
- `npm install`, `npm run dev` for local dev, `npm run build`, `npm run lint`, `npm test`.

## CI

GitHub Actions runs lint + build on push/PR to `main` (`.github/workflows/ci.yml`).

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
])

```

You can also install [eslint-plugin-react-x](https://npmx.dev/package/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://npmx.dev/package/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Add this for React hooks linting
      reactX.configs['recommended-typescript'],
      // Add this for React DOM linting
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
])

```
