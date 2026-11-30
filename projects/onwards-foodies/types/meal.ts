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
