import Link from "next/link";
import { notFound } from "next/navigation";

import { DUMMY_NEWS } from "@/dummy-news";

// A Server Component, so it can be async and await params. PageProps is a global
// type that Next.js generates from the folder names: renaming [slug] turns
// params.slug into a type error.
export default async function NewsDetailPage({
  params,
}: PageProps<"/news/[slug]">) {
  const { slug: newsSlug } = await params;
  const newsItem = DUMMY_NEWS.find((newsItem) => newsItem.slug === newsSlug);

  // find() returns undefined when no slug matches. notFound() returns `never`,
  // so TypeScript treats newsItem as a NewsItem below.
  if (!newsItem) {
    notFound();
  }

  return (
    <article className="news-article">
      <header>
        <Link href={`/news/${newsItem.slug}/image`}>
          <img src={`/images/news/${newsItem.image}`} alt={newsItem.title} />
        </Link>
        <h1>{newsItem.title}</h1>
        <time dateTime={newsItem.date}>{newsItem.date}</time>
      </header>
      <p>{newsItem.content}</p>
    </article>
  );
}
