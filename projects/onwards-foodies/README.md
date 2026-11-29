# Onwards Foodies

A practice app for a community that shares meals and recipes.

**Status:** just started. It has the root layout, a placeholder home page, and
the images for the first features.

It uses **Next.js 16** and **React 19**.

## Reading order

1. [`app/layout.tsx`](app/layout.tsx): the root layout, metadata, and header
   background.
2. [`app/page.tsx`](app/page.tsx): the placeholder home page at `/`.

## Study notes

- Images in `assets/` are meant to be imported in code, which gives
  `next/image` their dimensions at build time. Files in `public/` are served
  by URL, such as `/images/burger.jpg`, so paths stored in data can use them.
  The meal photos and the logo are in both folders.
- In Next.js 16, `params` and `searchParams` are Promises, so Server Components
  must `await` them. `next lint` no longer exists, so `npm run lint` runs
  ESLint directly, using `eslint.config.mjs`.
- The current `create-next-app` template turns on `cacheComponents` and
  `partialPrefetching`. They are off here to keep the starter's configuration.

## Study questions

1. Which images should be imported from `assets/`, and which should be served
   from `public/`? Why?
2. Why is `/` prerendered at build time? What would make it render on request?
3. How would turning on `cacheComponents` change the way pages load data?

## Running the app

```sh
npm ci
npm run dev
```

Then open <http://localhost:3000>.
