import { notFound } from "next/navigation";

import { DUMMY_NEWS } from "@/dummy-news";

// params includes the slug from the parent [slug] folder.
export default async function ImagePage({
  params,
}: PageProps<"/news/[slug]/image">) {
  const { slug: newsItemSlug } = await params;
  const newsItem = DUMMY_NEWS.find((newsItem) => newsItem.slug === newsItemSlug);

  if (!newsItem) {
    notFound();
  }

  return (
    <div className="fullscreen-image">
      <img src={`/images/news/${newsItem.image}`} alt={newsItem.title} />
    </div>
  );
}
