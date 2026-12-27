// At the top of a file, "use server" makes every export a Server Action.
"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import type { MealInput } from "@/types/meal";
import { saveMeal } from "./meals";

// What the form shows after a submission. null means there is no error.
type ShareMealState = {
  message: string | null;
};

const allowedImageTypes = ["image/jpeg", "image/png"];

// get() returns File | string | null, because TypeScript can't see the form and
// anyone can send a request without it. Anything but text becomes "", which
// isInvalidText() rejects.
function getText(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

function isInvalidText(text: string) {
  return text === "";
}

// Checks for name@domain.tld. Only sending an email proves the address exists.
function isInvalidEmail(email: string) {
  return !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isInvalidImage(image: File) {
  return (
    // A file input left empty still submits a File, with a size of 0.
    image.size === 0 ||
    !allowedImageTypes.includes(image.type) ||
    // The sender chooses the type and the name separately. saveMeal() reuses the
    // name's extension, so without this check "x.html" could be sent as a PNG.
    !/\.(jpe?g|png)$/i.test(image.name)
  );
}

// useActionState passes the previous state first, so formData comes second.
// Declaring the return type checks that every result matches the form's state.
export async function shareMeal(
  prevState: ShareMealState,
  formData: FormData,
): Promise<ShareMealState> {
  const title = getText(formData, "title");
  const summary = getText(formData, "summary");
  const instructions = getText(formData, "instructions");
  const image = formData.get("image");
  const creator = getText(formData, "name");
  const creator_email = getText(formData, "email");

  if (
    isInvalidText(title) ||
    isInvalidText(summary) ||
    isInvalidText(instructions) ||
    isInvalidText(creator) ||
    isInvalidEmail(creator_email) ||
    // instanceof narrows image to File for the next check and the code below.
    !(image instanceof File) ||
    isInvalidImage(image)
  ) {
    return {
      message: "Invalid input.",
    };
  }

  const meal: MealInput = {
    title,
    summary,
    instructions,
    image,
    creator,
    creator_email,
  };

  await saveMeal(meal);
  // /meals is built once, so without this production keeps showing the old list.
  revalidatePath("/meals");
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
