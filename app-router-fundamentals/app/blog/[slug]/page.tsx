// Dynamic route "/blog/[slug]": the [slug] folder matches any single segment,
// so /blog/post-1 and /blog/post-2 both render this Server Component.

// Next.js passes the matched segment in `params`, keyed by the folder name.
// URL segments are always strings. In Next 14, `params` is a plain object;
// from Next 15 on it becomes a Promise and must be awaited.
type BlogPostPageProps = {
  params: {
    slug: string;
  };
};

export default function BlogPostPage({ params }: BlogPostPageProps) {
  return (
    <main>
      <h1>Blog Post</h1>
      <p>{params.slug}</p>
    </main>
  );
}

/*
 * Use cases and architectural decisions
 *
 * - Use a dynamic segment when many URLs share one page structure, such as
 *   posts, products, or profiles. A readable slug makes a clearer URL than a
 *   database ID, but it must be unique and should rarely change.
 * - `params` comes from the URL, so `slug: string` describes its type but
 *   doesn't prove the post exists. A real page would look up the slug and call
 *   `notFound()` when there is no match. This one renders any slug.
 * - React escapes {params.slug} when rendering it as text. That doesn't make it
 *   safe elsewhere: a database query still needs parameters.
 * - Without `generateStaticParams`, Next.js renders each slug on request.
 *   Adding it prerenders the known slugs at build time: faster responses, in
 *   exchange for longer builds and a plan for updating the content.
 * - Reading `params` on the server needs no "use client". A Client Component
 *   deeper in the tree could call `useParams()` instead.
 */
