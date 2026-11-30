import sql from "better-sqlite3";

import type { Meal } from "@/types/meal";

const db = sql("meals.db");

export async function getMeals() {
  // Deliberate delay to simulate a slow database.
  await new Promise((resolve) => setTimeout(resolve, 2000));
  // [] means the query has no parameters. Meal describes each row but isn't
  // checked at runtime, so keep it in sync with the table in initdb.ts.
  return db.prepare<[], Meal>("SELECT * FROM meals").all();
}

/*
 * Use cases and architectural decisions
 *
 * - Server Components can call this directly, so reading meals needs no API
 *   route. Use a route handler when other apps or browser code need the data.
 * - SQLite suits local apps and single servers. Many serverless hosts don't keep
 *   local file changes, so saved meals could be lost; use a hosted database.
 * - better-sqlite3 is synchronous: each query blocks the Node.js process. `async`
 *   doesn't change that, so keep queries short.
 * - SELECT * includes creator_email. Select only the needed columns before
 *   passing meals to a Client Component, because its props reach the browser.
 */
