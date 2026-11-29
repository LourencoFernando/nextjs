---
name: js-to-ts
description: Port JavaScript React or Next.js code to typed TypeScript in one of this repo's apps. Use when the user shares `.js`/`.jsx` code to write in TypeScript, or asks to type or port a JavaScript file or app, including `.tsx` files that still hold untyped JavaScript.
argument-hint: "[code or file path] [target app or file]"
---

Port the given JavaScript into idiomatic, strictly typed TypeScript that runs on
the target app's installed versions.

Source and target: $ARGUMENTS

1. **Locate.** Identify the source (pasted code or a path) and the target app
   and file. Read the app's `package.json` and `tsconfig.json` for the installed
   `next`, `react`, and `typescript` versions and the import alias. Infer the
   target from Git status and the folder layout; ask only when two apps fit
   equally. When the source is a whole app or folder, read every source file,
   including `.ts` and `.tsx` files: the user often creates a `.tsx` file and
   writes plain JavaScript in it. Judge each file by its contents, not its
   extension; a passing `tsc` doesn't prove it, since untyped code with no
   parameters still compiles. Done when the source, target path, and versions
   are known, and every file holding untyped code is on the list to port.

2. **Align versions.** Check every Next.js and React API in the source against
   the installed versions, and rewrite each outdated one to its current form.
   Common gaps:
   - `params` and `searchParams` in pages, layouts, and route handlers are
     Promises: `await` them in Server Components, `use()` them in Client
     Components.
   - Pages Router code maps to the App Router: `getServerSideProps` and
     `getStaticProps` → data fetched in an async Server Component,
     `getStaticPaths` → `generateStaticParams`, `pages/api` → `route.ts`
     handlers, `next/head` → `metadata` or `generateMetadata`, `next/router` →
     `next/navigation`.
   - `fetch` caching defaults differ between Next.js major versions; state the
     caching option explicitly when the behavior depends on it.

   Done when every API in the source is confirmed current or rewritten, and
   each rewrite is noted for the report.

3. **Type it.** Write `.tsx` for files with JSX and `.ts` otherwise, keeping
   the source's names, structure, and behavior. Type the boundaries where data
   enters, and let inference carry locals and return values:
   - component props as a named `type <Component>Props`;
   - route `params` and `searchParams`, or the generated `PageProps<"/route">`
     and `LayoutProps<"/route">` helpers when the installed Next.js provides
     them;
   - fetched or parsed data as a named type; move it to the app's shared types
     file once a second file uses it;
   - `useState<T>()` when the initial value is empty or `null`;
   - event handlers (`React.ChangeEvent<HTMLInputElement>`,
     `React.FormEvent<HTMLFormElement>`) and `FormData` in Server Actions;
   - Next.js types: `Metadata`, `NextRequest`, `NextResponse`.

   Give every value a concrete type or `unknown`. Narrow `unknown` (JSON
   bodies, `catch` errors, `FormData` entries) with a runtime check before use.
   Add `"use client"` only to files that use state, effects, browser APIs, or
   event handlers. Done when the file has no implicit or explicit `any`.

4. **Comment.** Add a short comment beside each non-obvious type saying what it
   describes and why it is needed, and note whether the file runs on the server
   or the client, including why a component needs `"use client"`. Use two-space
   indentation, double quotes, and semicolons. Preserve commented-out
   alternatives and intentional error demonstrations from the source; mark an
   intentional type error with `// @ts-expect-error` and a reason.

5. **Validate.** In the app's folder, run `npx tsc --noEmit` and `npm run lint`,
   plus `npm run build` when the code touches routing, rendering, data
   fetching, or configuration. Resolve each error by correcting the types or
   the code. Done when every command passes.

6. **Report.** List the files written, each version rewrite from step 2 with
   its reason, any type choice worth learning from, and the validation results.
