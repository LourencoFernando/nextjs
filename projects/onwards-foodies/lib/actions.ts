// At the top of a file, "use server" makes every export a Server Action.
"use server";

import { redirect } from "next/navigation";

import type { MealInput } from "@/types/meal";
import { saveMeal } from "./meals";

// get() returns File | string | null, because TypeScript can't see the form and
// anyone can send a request without it.
function getText(formData: FormData, name: string) {
  const value = formData.get(name);

  if (typeof value !== "string") {
    throw new Error(`Missing text field: ${name}`);
  }

  return value;
}

function getFile(formData: FormData, name: string) {
  const value = formData.get(name);

  // A file input left empty still submits a File, with a size of 0.
  if (!(value instanceof File) || value.size === 0) {
    throw new Error(`Missing file: ${name}`);
  }

  return value;
}

export async function shareMeal(formData: FormData) {
  const meal: MealInput = {
    title: getText(formData, "title"),
    summary: getText(formData, "summary"),
    instructions: getText(formData, "instructions"),
    image: getFile(formData, "image"),
    creator: getText(formData, "name"),
    creator_email: getText(formData, "email"),
  };

  await saveMeal(meal);
  // redirect() works by throwing, so keep it outside any try/catch.
  redirect("/meals");
}

/*
 * Use cases and architectural decisions
 *
 * - Use a Server Action for changes made from your own pages, such as saving a
 *   form. Use a route handler when other apps or webhooks need a URL to call.
 * - Anyone can call an action without the form, so check its values here. The
 *   form's `required` and `accept` attributes only guide the user.
 * - A separate file lets Client Components import the action. They can't define
 *   one themselves.
 * - Requests are limited to 1 MB by default, so larger photos fail. Raise
 *   experimental.serverActions.bodySizeLimit in next.config.ts to accept them.
 */
