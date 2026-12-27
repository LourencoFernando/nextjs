export type Meal = {
  id: number;
  title: string;
  slug: string;
  // A URL path such as "/images/burger.jpg", not an imported image.
  image: string;
  summary: string;
  instructions: string;
  creator: string;
  creator_email: string;
};

// A row to insert: SQLite generates the id, so new meals don't have one yet.
export type NewMeal = Omit<Meal, "id">;

// What the share form submits: the slug isn't created yet, and the image is the
// uploaded file instead of a path.
export type MealInput = Omit<NewMeal, "slug" | "image"> & {
  image: File;
};
