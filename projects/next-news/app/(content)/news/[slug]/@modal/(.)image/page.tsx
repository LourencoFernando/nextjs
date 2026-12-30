// useRouter and onClick need a Client Component.
"use client";

import { use } from "react";
import { notFound, useRouter } from "next/navigation";

import { DUMMY_NEWS } from "@/dummy-news";

// (.)image intercepts the image route next to it, but only when the user clicks
// a link. Opening the URL directly or refreshing renders image/page.tsx.
//
// Both pages have the same URL, so Next.js generates one route type for them.
export default function InterceptedImagePage({
  params,
}: PageProps<"/news/[slug]/image">) {
  // Client Components can't be async, so use() reads the params Promise here.
  const { slug: newsItemSlug } = use(params);

  const router = useRouter();

  const newsItem = DUMMY_NEWS.find((newsItem) => newsItem.slug === newsItemSlug);

  if (!newsItem) {
    notFound();
  }

  return (
    <>
      <div className="modal-backdrop" onClick={router.back} />
      <dialog className="modal" open>
        <div className="fullscreen-image">
          <img src={`/images/news/${newsItem.image}`} alt={newsItem.title} />
        </div>
      </dialog>
    </>
  );
}
