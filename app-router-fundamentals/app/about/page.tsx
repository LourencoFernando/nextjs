// About page for the "/about" route: the folder name becomes the URL segment,
// and page.tsx makes it publicly reachable. A Server Component with no props.
export default function AboutPage() {
  return (
    <main>
      <h1>About Us</h1>
    </main>
  );
}

/*
 * Use cases and architectural decisions
 *
 * - Use a static segment when the URL is known in advance, such as /about,
 *   /pricing, or /contact.
 * - The page reads no request data, so Next.js prerenders it at build time and
 *   can serve the same HTML to everyone.
 * - The tradeoff: its text lives in the code, so changing it means a new build.
 *   If editors need to update it, load it from a CMS and use revalidation.
 */
