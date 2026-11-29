// Home page for the "/" route: a Server Component, rendered on the server.
// It takes no props, so it needs no props type.
import Header from "@/components/header";
import Link from "next/link";

export default function Home() {
  return (
    <main>
      <Header />

      <p>🔥 Let&apos;s get started! 🔥</p>
      {/* <Link> navigates on the client without a full page reload, and
          prefetches /about when the link scrolls into view. Its `href` is
          typed, so it must be a string or URL object. */}
      <p>
        <Link href="/about">About Us</Link>
      </p>
    </main>
  );
}

/*
 * Use cases and architectural decisions
 *
 * - Use a Server Component for a landing page like this: it only shows content
 *   and links, so its own code adds nothing to the browser bundle.
 * - Use <Link> for internal routes. A plain <a> would reload the whole document
 *   and lose client state. <Link> is a Client Component, but using it doesn't
 *   make this page one.
 * - Prefetching, which runs only in production builds, makes navigation faster
 *   but costs extra requests. On a page with many links, `prefetch={false}` can
 *   reduce them.
 */
