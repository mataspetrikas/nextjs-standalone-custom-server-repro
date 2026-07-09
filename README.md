# Next.js custom-server + `useRouter()` in `_app` → "NextRouter was not mounted" in production

Minimal reproduction for a Next.js bug report.

## Bug

Using the **documented** custom-server pattern (https://nextjs.org/docs/app/guides/custom-server) in **production**, combined with any component that calls `useRouter()` inside `_app` (here, `next-translate-plugin`'s `I18nProvider`), throws:

```
Error: NextRouter was not mounted. https://nextjs.org/docs/messages/next-router-not-mounted
```

This is thrown during Next's own internal `_document.getInitialProps` → `ctx.renderPage()` pass — no custom `_document.js` is used in this repro, it's Next's default `Document.getInitialProps`.

## Reproduction

```bash
npm install
npm run build            # next build --webpack (next-translate-plugin needs webpack, not Turbopack)
NODE_ENV=production npm run start:custom   # node server.js — the documented custom-server pattern
curl -i http://localhost:3000/
```

Expected: `200`, page renders.
Actual: `500`, `Error: NextRouter was not mounted`.

## Isolation

| Config | Result |
|---|---|
| Documented custom server (`server.js`) + production | **500 — reproduces** |
| Same, with `output: 'standalone'` removed from `next.config.js` | **500 — still reproduces** |
| Next's own generated standalone server (`npm run start:next-standalone`, after adding `output:'standalone'` back) | 200 — works |
| Same custom server, dev mode (`npm run start:custom-dev`, `server-dev-match.js`) | 200 — works |

So `output: 'standalone'` is **not** the trigger — it's specifically: documented custom-server API + production mode + a `useRouter()` call inside `_app`.

## Environment

- next `16.2.10`
- react / react-dom `19.2.6`
- next-translate / next-translate-plugin `3.2.0` (the library that happens to call `useRouter()` inside `_app` here — any component doing the same would hit this)
- node `24.18.0`

## Files

- `next.config.js` — `output: 'standalone'` + `i18n` config, wrapped with `next-translate-plugin`
- `server.js` — the documented custom-server pattern, used for the production repro
- `server-dev-match.js` — same pattern but forcing `dev: true, webpack: true`, used as the dev-mode control
- `pages/_app.js`, `pages/index.js`, `pages/other.js` — plain pages-router pages, `getInitialProps` on both `_app` and `index`
- No custom `_document.js` — uses Next's default
