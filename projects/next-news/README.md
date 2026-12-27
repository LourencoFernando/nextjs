# Next News

A practice app for a news site, used to explore routing and page rendering in
depth.

**Status:** just started. The app has a root layout and a home page.

It uses **Next.js 16** and **React 19**.

## Reading order

1. [`app/layout.tsx`](app/layout.tsx): the root layout, metadata, and global
   styles.
2. [`app/page.tsx`](app/page.tsx): the home page.

## Study notes

### Configuration

- The `create-next-app` 16.5.3 template turns on `cacheComponents` and
  `partialPrefetching`. They are off here to keep the starter's configuration.
- `overrides` in `package.json` lets three ESLint plugins use ESLint 10. They
  work with it, but don't list it as supported yet, so `npm install` would warn.

## Study questions

1. Why must the root layout render `<html>` and `<body>`?
2. When is the home page rendered: at build time or on each request? How can you
   tell from the `npm run build` output?

## Running the app

Use Node.js 24 (see the root `.nvmrc`). In this folder:

```sh
npm ci
npm run dev
```

Then open <http://localhost:3000>.
