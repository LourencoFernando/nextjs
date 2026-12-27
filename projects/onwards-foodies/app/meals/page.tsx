import type { Metadata } from "next";
import Link from "next/link";

import classes from "./page.module.css";
import MealsGrid from "@/components/meals/meals-grid";
import { getMeals } from "@/lib/meals";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "All Meals",
  description: "Browse the delicious meals shared by our vibrant community.",
};

async function Meals() {
  console.log("fetching data...");
  const meals = await getMeals();

  return <MealsGrid meals={meals} />;
}

export default function MealsPage() {
  return (
    <>
      <header className={classes.header}>
        <h1>
          Delicious meals, created{" "}
          <span className={classes.highlight}>by you</span>
        </h1>
        <p>
          Choose your favorite recipe and cook it yourself. It is easy and fun!
        </p>
        <p className={classes.cta}>
          <Link href="/meals/share">
            Share Your Favorite Recipe
          </Link>
        </p>
      </header>
      <main className={classes.main}>
        <Suspense fallback={<p className={classes.loading}>Fetching meals...</p>}>
          <Meals />
        </Suspense>
      </main>
    </>
  );
}

/*
 * Use cases and architectural decisions
 *
 * - Use this for pages with one slow part, such as a product list or dashboard
 *   panel. Wrapping only that part in <Suspense> lets the rest appear first.
 * - Meals is a separate component because the fallback only covers components
 *   inside the boundary. With the await in MealsPage, the whole page would wait.
 * - <Suspense> doesn't load data on every visit. This route is static, so a
 *   production build loads the meals once and visitors never see the fallback.
 * - To show new meals, call revalidatePath("/meals") after saving one and keep
 *   the page fast, or add `await connection()` to Meals to query every visit.
 */
