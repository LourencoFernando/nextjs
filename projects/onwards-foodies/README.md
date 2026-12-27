# Onwards Foodies

A practice app for a community that shares meals and recipes.

**Status:** complete as a practice project. `/meals` lists meals from a local
SQLite database, each meal has a details page with its own metadata, and the
share form checks and saves new meals. See
[Known limitations](#known-limitations) for what a real app would need to fix.

It uses **Next.js 16**, **React 19**, **better-sqlite3**, **slugify**, and
**xss**.

## Reading order

Files marked with **★** end with notes on use cases and architectural
decisions.

1. [`app/layout.tsx`](app/layout.tsx): the root layout, metadata, and shared
   header.
2. [`components/main-header/main-header.tsx`](components/main-header/main-header.tsx):
   a Server Component that renders Client Component links.
3. **★** [`components/main-header/nav-link.tsx`](components/main-header/nav-link.tsx):
   a small Client Component that highlights the active link.
4. [`app/page.tsx`](app/page.tsx) and
   [`components/images/image-slideshow.tsx`](components/images/image-slideshow.tsx):
   the home page and a slideshow that uses state and an effect.
5. [`app/community/page.tsx`](app/community/page.tsx): a static page with
   imported images.
6. [`types/meal.ts`](types/meal.ts) and [`initdb.ts`](initdb.ts): the shared
   meal types, and the script that creates the table and sample meals.
7. **★** [`lib/meals.ts`](lib/meals.ts): typed database queries, and saving a
   meal with its image.
8. **★** [`app/meals/page.tsx`](app/meals/page.tsx): loading meals on the server
   inside `<Suspense>`, with static metadata.
9. [`components/meals/meals-grid.tsx`](components/meals/meals-grid.tsx) and
   [`components/meals/meal-item.tsx`](components/meals/meal-item.tsx): the meal
   list and its cards.
10. [`app/meals/loading-out.tsx`](app/meals/loading-out.tsx): the earlier
    `loading.tsx` version, turned off by its name.
11. **★** [`app/meals/[mealSlug]/page.tsx`](app/meals/%5BmealSlug%5D/page.tsx):
    a dynamic route that loads one meal by its slug and uses it for the page's
    metadata.
12. [`app/meals/error.tsx`](app/meals/error.tsx),
    [`app/meals/not-found.tsx`](app/meals/not-found.tsx), and
    [`app/not-found.tsx`](app/not-found.tsx): error and 404 pages.
13. [`app/meals/share/page.tsx`](app/meals/share/page.tsx) and
    [`components/meals/image-picker.tsx`](components/meals/image-picker.tsx): the
    share form, which shows the action's result with `useActionState`, and a file
    input with a preview.
14. **★** [`lib/actions.ts`](lib/actions.ts): the Server Action that checks and
    saves the form.

## Study notes

### Routes

| URL                | Rendering  |
| ------------------ | ---------- |
| `/`                | Build time |
| `/community`       | Build time |
| `/meals`           | Build time |
| `/meals/share`     | Build time |
| `/meals/:mealSlug` | On request |

- Fixed segments take priority over dynamic ones, so `/meals/share` never opens
  the details page. A meal can't use `share` as its slug.
- `params` and `searchParams` are Promises in Next.js 16, so Server Components
  must `await` them.
- Next.js uses the closest `not-found.tsx`, so a missing meal shows "Meal not
  found" and other unknown URLs show the general page.
- `error.tsx` must be a Client Component, because React error boundaries run in
  the browser.

### Metadata

- A page's `metadata` replaces the fields it shares with the root layout. Pages
  without their own, such as `/community`, keep the layout's title and
  description.
- `/meals` exports a fixed `metadata` object. The details page uses
  `generateMetadata()`, because its title and description come from the meal.
- `generateMetadata()` receives the same props as the page, so it must also
  `await` `params`.
- Both exports only work in Server Components. `/meals/share` is a Client
  Component, so it can't export its own metadata.

### Data and types

- `Meal` describes a full table row. `NewMeal` omits the ID, because SQLite
  creates it, and `MealItem` uses `Pick` to ask only for the fields it displays.
- `MealInput` is what the share form sends: it has no slug yet, and its image is
  a `File`. `saveMeal()` turns it into a `NewMeal`, which stores an image path.
- TypeScript doesn't check the SQL or the rows it returns, so update `Meal` and
  the table in `initdb.ts` together.
- Use placeholders such as `?` or `@slug` for values in SQL. Building the query
  from user input allows SQL injection.
- The details page inserts instructions as HTML to show line breaks, so
  `saveMeal()` cleans them with `xss` first.

### Images and styles

- Images imported from `assets/` give `next/image` their dimensions at build
  time. Files in `public/` are served by URL, such as `/images/burger.jpg`, so
  the database can store their paths. The meal photos and the logo are in both
  folders.
- The meal cards use `<Image fill>` because an image path has no dimensions.
  They don't set `sizes` yet, so browsers may download larger images than they
  need.
- The logo uses `preload`, which replaces the deprecated `priority` prop.
- CSS Modules make class names local to the files that import them, so several
  files can use names such as `.header`. `globals.css` is for shared styles.

### Configuration

- `better-sqlite3` is pinned to an exact version, so each update to its native
  code can be reviewed first. `npm audit` doesn't check its copy of SQLite, so
  check SQLite's releases too.
- `next lint` no longer exists, so `npm run lint` runs ESLint directly, using
  `eslint.config.mjs`.
- The `create-next-app` 16.5.3 template turns on `cacheComponents` and
  `partialPrefetching`. They are off here to keep the starter's configuration.
- `overrides` in `package.json` lets three ESLint plugins use ESLint 10. They
  work with it, but don't list it as supported yet, so `npm install` would warn.

### Known limitations

- An uploaded image can replace an existing one. The file is saved before SQLite
  checks for a duplicate slug, so a meal titled "Burger" with a `.jpg` image
  replaces `burger.jpg`.
- A repeated title fails with an error, because slugs must be unique.
- `shareMeal()` checks an image's type and extension, but not its contents, so a
  renamed file can still be uploaded.
- After invalid input, the form shows a message but loses what the user typed,
  because React resets a form when its action finishes. The image preview stays,
  even though the file input is empty.
- `saveMeal()` can't report a failed image write to the form, because the error
  is thrown inside a callback.

## Study questions

1. Why does `NavLink` need `"use client"` when `MainHeader` doesn't?
2. What would change if `MealsPage` awaited `getMeals()` itself?
3. Why does "Fetching meals..." appear in development but not in a production
   build? What would make it appear in both?
4. After someone shares a meal, when would you use `revalidatePath()`, and when
   would you use `connection()`?
5. What reaches the browser if a Client Component receives a full `Meal`?
6. Why does `NewMeal` use `Omit` while `MealItem` uses `Pick`?
7. Which images should be imported from `assets/`, and which should be served
   from `public/`? Why?
8. What would need to change to run this app on a serverless host?
9. Why does `shareMeal()` check the fields when the inputs are already
   `required`?
10. Why does the details page use `generateMetadata()` when `/meals` uses a
    `metadata` object? How could `/meals/share` get its own title?

## Running the app

Use Node.js 24 (see the root `.nvmrc`). `better-sqlite3` needs version 22 or
later, and Node.js 24 can run `initdb.ts` directly.

Run these commands in this folder, because `meals.db` is created in and opened
from the current one:

```sh
npm ci
node initdb.ts   # first time only
npm run dev
```

Then open <http://localhost:3000>.

- Run `initdb.ts` before opening `/meals` or running `npm run build`. Otherwise,
  the query fails with `no such table: meals`.
- Node.js shows a `MODULE_TYPELESS_PACKAGE_JSON` warning, but the script still
  works.
- Running the script again fails because the sample meals already exist. To
  start over, stop the server, delete `meals.db`, and run it again. This also
  deletes any meals added since.
- Git ignores `meals.db`, so each copy of the project needs its own.
