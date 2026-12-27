import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { getMeal } from "@/lib/meals";
import classes from "./page.module.css";

// PageProps is a global type that Next.js generates from the folder names, so
// renaming [mealSlug] turns params.mealSlug into a type error.
export async function generateMetadata({
  params,
}: PageProps<"/meals/[mealSlug]">): Promise<Metadata> {
  const { mealSlug } = await params;
  const meal = getMeal(mealSlug);

  if (!meal) {
    notFound();
  }

  return {
    title: meal.title,
    description: meal.summary,
  };
}

export default async function MealDetailsPage({
  params,
}: PageProps<"/meals/[mealSlug]">) {
  const { mealSlug } = await params;
  const meal = getMeal(mealSlug);

  // notFound() returns `never`, so TypeScript drops `undefined` from meal below.
  if (!meal) {
    notFound();
  }

  meal.instructions = meal.instructions.replace(/\n/g, "<br />");

  return (
    <>
      <header className={classes.header}>
        <div className={classes.image}>
          <Image src={meal.image} alt={meal.title} fill />
        </div>
        <div className={classes.headerText}>
          <h1>{meal.title}</h1>
          <p className={classes.creator}>
            by <a href={`mailto:${meal.creator_email}`}>{meal.creator}</a>
          </p>
          <p className={classes.summary}>{meal.summary}</p>
        </div>
      </header>
      <main>
        {/* React doesn't escape this HTML. It is safe only because saveMeal()
            sanitizes the instructions with xss before storing them. */}
        <p
          className={classes.instructions}
          dangerouslySetInnerHTML={{
            __html: meal.instructions,
          }}
        ></p>
      </main>
    </>
  );
}

/*
 * Use cases and architectural decisions
 *
 * - Use a dynamic route when many pages share one layout and differ only in
 *   their data, such as products, articles, or profiles.
 * - This page renders on each request, so a new meal's page works right away.
 *   generateStaticParams would prerender known meals for faster responses.
 * - notFound() returns a 404 and shows the nearest not-found.tsx. Use it for
 *   missing data, and let real failures reach error.tsx.
 * - Use generateMetadata when the title depends on the data, and a static
 *   metadata object otherwise. It runs separately from the page, so getMeal()
 *   queries twice; with a slower source, share one result with React's cache().
 */
