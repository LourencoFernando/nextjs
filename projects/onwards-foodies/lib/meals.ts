import fs from "node:fs";

import sql from "better-sqlite3";
import slugify from "slugify";
import xss from "xss";

import type { Meal, MealInput, NewMeal } from "@/types/meal";

const db = sql("meals.db");

export async function getMeals() {
  // Deliberate delay to simulate a slow database.
  await new Promise((resolve) => setTimeout(resolve, 2000));
  // throw new Error("error loading database");
  // [] means the query has no parameters. Meal describes each row but isn't
  // checked at runtime, so keep it in sync with the table in initdb.ts.
  return db.prepare<[], Meal>("SELECT * FROM meals").all();
}

export function getMeal(slug: string) {
  // [string] types the value for the ? placeholder, which also prevents SQL
  // injection. get() returns undefined when no row matches the slug.
  return db.prepare<[string], Meal>("SELECT * FROM meals WHERE slug = ?").get(slug);
}

export async function saveMeal(meal: MealInput) {
  const slug = slugify(meal.title, { lower: true });
  // The details page renders instructions as HTML, so escape unsafe tags first.
  const instructions = xss(meal.instructions);

  const extension = meal.image.name.split(".").pop();
  const fileName = `${slug}.${extension}`;

  const stream = fs.createWriteStream(`public/images/${fileName}`);
  const bufferedImage = await meal.image.arrayBuffer();

  stream.write(Buffer.from(bufferedImage), (error) => {
    if (error) {
      throw new Error("Saving image failed!");
    }
  });

  const newMeal: NewMeal = {
    ...meal,
    slug,
    instructions,
    image: `/images/${fileName}`,
  };

  db.prepare<NewMeal>(`
    INSERT INTO meals
      (title, summary, instructions, creator, creator_email, image, slug)
    VALUES (
      @title,
      @summary,
      @instructions,
      @creator,
      @creator_email,
      @image,
      @slug
    )
  `).run(newMeal);
}

/*
 * Use cases and architectural decisions
 *
 * - Server Components can call this directly, so reading meals needs no API
 *   route. Use a route handler when other apps or browser code need the data.
 * - SQLite and public/images suit local practice. Many serverless hosts don't
 *   keep local file changes, and `next start` only serves public files that
 *   existed at build time; use a hosted database and file storage instead.
 * - better-sqlite3 is synchronous: each query blocks the Node.js process. `async`
 *   doesn't change that, so keep queries short.
 * - SELECT * includes creator_email. Select only the needed columns before
 *   passing meals to a Client Component, because its props reach the browser.
 */
