// Blog index for the "/blog" route: a Server Component with no props.
// Each link points to the dynamic route in blog/[slug]/page.tsx.
import Link from "next/link";

export default function BlogPage() {
  return (
    <main>
      <h1>The Blog</h1>
      <p>
        <Link href="/blog/post-1">Post 1</Link>
      </p>
      <p>
        <Link href="/blog/post-2">Post 2</Link>
      </p>
    </main>
  );
}

/*
 * Use cases and architectural decisions
 *
 * - Use an index page like this for a list that leads to detail pages, such as
 *   blog posts, products, or orders.
 * - The links are hardcoded to keep the focus on routing. With real data, this
 *   Server Component could be async, load the posts directly, and map over them,
 *   with no useEffect or API route needed.
 * - Nothing connects these links to real posts: TypeScript accepts
 *   "/blog/any-text", and the dynamic route renders it. Building the links from
 *   the data source would keep the list and the posts in sync.
 */
