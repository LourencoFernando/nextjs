# Next.js: From Fundamentals to Real Projects

A learning project for understanding Next.js and React deeply, from the basics of
components and routing to full-stack apps, with an eye on the design decisions
behind them.

The goal is to explain how the framework works, why a design makes sense, and
which tradeoffs it introduces, and then put that understanding into practice.

**Status:** ongoing. The first topic and the first practice project are done, and
more are added as the learning progresses.

## Learning focus

- **React foundations:** components, props, state, events, and hooks.
- **Routing:** the App Router, file-based routes, layouts, dynamic segments,
  loading and error states, and navigation.
- **Rendering:** Server and Client Components, static and dynamic rendering,
  streaming, and where code runs (server, client, or build time).
- **Data:** fetching data in Server Components, Server Actions and forms,
  mutations, caching, and revalidation.
- **Full-stack features:** route handlers, databases, authentication, metadata,
  images, and deployment.
- **Practice:** small apps that connect these concepts to real design decisions.

## Learning with AI

Use AI to explore ideas, compare approaches, challenge assumptions, and review
implementations. Build the ability to explain, validate, and improve generated
code independently.

For each topic:

1. Understand the concept and the problem it solves.
2. Implement a small example and explore its limits.
3. Compare alternatives and explain the tradeoffs.
4. Record what it means for larger systems and architectural decisions.

## Prerequisites

- **Node.js 24** (see `.nvmrc`). Next.js 16 needs Node.js 20.9 or later.
- **npm.** Each app has its own `package.json`, so run `npm ci` inside the app
  folder before working on it.

## Layout

- `<topic>/`: one folder per topic, each with a `README.md` (reading order,
  study notes, and study questions) and one or more Next.js apps.
- `projects/<name>/`: larger practice apps that combine several topics.

Folder names are kebab-case (`routing-and-layouts`, not `Routing & Layouts`),
so links and shell commands need no escaping or quotes.

## Exercises and notes

Follow the folders in this order. Each one has a README with a reading order,
concept notes, and study questions.

1. [App Router fundamentals](app-router-fundamentals/README.md): file-based
   routes, the root layout, metadata, `<Link>`, shared components, and dynamic
   segments.
2. [Onwards Foodies](projects/onwards-foodies/README.md): a practice app for a
   community that shares meals and recipes, with SQLite, streaming, Server
   Actions and forms, error pages, and static and dynamic metadata.
3. [Next News](projects/next-news/README.md): a news site that explores routing
   and page rendering in depth. In progress.

## Type-checking and running

Each app is a standalone Next.js project. Inside its folder:

```sh
npm ci             # install dependencies
npx tsc --noEmit   # type-check
npm run lint       # lint
npm run dev        # dev server with fast refresh
npm run build      # production build (type-checks too)
```

Each topic or project README lists anything specific to its apps.
