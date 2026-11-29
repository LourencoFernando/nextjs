// Shared header, kept outside app/ so that folder holds only routing files.
// This is a convention: inside app/, only special files such as page.tsx and
// route.ts create public routes, so header.tsx wouldn't become one there.
// A Server Component: no state or events, so it needs no "use client".
export default function Header() {
  return (
    // A fragment (<>...</>) groups the two elements without adding a wrapper
    // to the DOM, since a component must return a single root.
    <>
      {/* A plain <img> serves the file from public/ as-is. ESLint suggests
          next/image instead, which resizes and lazy-loads images. */}
      <img src="/logo.png" alt="A server surrounded by magic sparkles." />
      <h1>Next.js App Router Fundamentals</h1>
    </>
  );
}

/*
 * Use cases and architectural decisions
 *
 * - Extract a component like this when several pages need the same markup. Only
 *   the home page uses it now; to show it on every page, move it to a layout.
 * - It stays a Server Component because it has no state, events, or browser
 *   APIs. If it gained a menu toggle, only the toggle would need "use client".
 * - Leaving out "use client" doesn't force this file to stay on the server: if
 *   a Client Component imports it, it joins the browser bundle too.
 * - <img> needs no setup, but it sends the original file at every screen size.
 *   next/image adds resizing, modern formats, and reserved space that avoids
 *   layout shift, but needs image dimensions and an optimizer in production.
 *   The lint warning stays visible to show that tradeoff.
 */
