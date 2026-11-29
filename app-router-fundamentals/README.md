# App Router fundamentals

A small practice app for learning how the App Router turns folders into
routes, and where its components run. The app lives directly in this topic
folder.

It uses **Next.js 14** and **React 18**. Newer versions change some of these
APIs: for example, `params` is a Promise from Next.js 15 on.

## Reading order

1. [`app/layout.tsx`](app/layout.tsx): the root layout, `children`, global CSS,
   and typed `metadata`.
2. [`app/page.tsx`](app/page.tsx): the `/` route and navigation with `<Link>`.
3. [`components/header.tsx`](components/header.tsx): a shared Server Component,
   fragments, and `<img>` compared with `next/image`.
4. [`app/about/page.tsx`](app/about/page.tsx): the static `/about` route.
5. [`app/blog/page.tsx`](app/blog/page.tsx): the `/blog` index, which links to
   the posts.
6. [`app/blog/[slug]/page.tsx`](app/blog/%5Bslug%5D/page.tsx): a dynamic
   segment and typed `params`.

Each file ends with notes on use cases and architectural decisions.

## Study notes

### Files and routes

| File                       | URL           | Rendering  |
| -------------------------- | ------------- | ---------- |
| `app/page.tsx`             | `/`           | Build time |
| `app/about/page.tsx`       | `/about`      | Build time |
| `app/blog/page.tsx`        | `/blog`       | Build time |
| `app/blog/[slug]/page.tsx` | `/blog/:slug` | On request |

- Folders define URL segments, but a segment is only a public page when its
  folder has a `page.tsx`. Other files can sit next to it without becoming
  routes.
- Some file names have a special meaning: `layout.tsx` wraps the routes below
  it, and `icon.png` becomes the site's icon.
- Files in `public/` are served from the site root, so `public/logo.png` is
  available at `/logo.png`.
- The home page links to `/about`. To see the blog, open `/blog` directly.

### Where code runs

- Pages and layouts are Server Components by default. Their own code isn't
  sent to the browser, although the page still loads the React and Next.js
  runtime.
- Add `"use client"` only where a component needs state, event handlers, or
  browser APIs. No file in this app needs it.
- "Server" can mean build time or request time. `npm run build` labels each
  route: `○` is static, and `ƒ` is rendered on request.

### Dynamic segments

- The folder name sets the key in `params`: `[slug]` gives `params.slug`.
- The type describes the value's shape, but doesn't check that the post exists.
  This example renders any slug; a real app would call `notFound()` when there
  is no match.
- `generateStaticParams` can prerender known slugs at build time.

### Styles and images

- The root layout imports `globals.css`, so its styles apply to every route.
- The stylesheet loads its fonts from Google with `@import`, which adds a
  request to another site before the fonts can load. `next/font` hosts them
  with the app instead.
- `npm run lint` shows one expected warning for the `<img>` in the header. It
  stays visible as part of the comparison with `next/image`.

## Study questions

1. Why doesn't `components/header.tsx` become a route? Would it become one
   inside `app/`?
2. What stays mounted when you go from `/` to `/about`? What would change with
   `<a>` instead of `<Link>`?
3. Why is `/about` built ahead of time while `/blog/post-1` is rendered on
   request? How could you prerender both?
4. What happens when you open `/blog/not-a-real-post`? Where should the app
   check that a post exists?
5. If the header needed a menu button, which part would need `"use client"`,
   and why not the whole page?
6. What happens to a component without `"use client"` when a Client Component
   imports it?
7. When is a plain `<img>` a reasonable choice over `next/image`?

## Running the app

```sh
npm ci
npm run dev
```

Then open <http://localhost:3000>. The `dev` script uses `-H localhost`, so
other devices on the network can't reach the dev server.
