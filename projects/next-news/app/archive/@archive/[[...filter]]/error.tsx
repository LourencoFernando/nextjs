// Next.js requires error files to be Client Components, because React error
// boundaries run in the browser.
"use client";

type FilterErrorProps = {
  // unknown, because JavaScript can throw any value, not only an Error.
  error: unknown;
};

export default function FilterError({ error }: FilterErrorProps) {
  return (
    <div id="error">
      <h2>An error occurred!</h2>
      {/* In production, Next.js replaces messages from Server Components with a
          generic one, so "Invalid filter." only shows in development. */}
      <p>{error instanceof Error ? error.message : "Unknown error."}</p>
    </div>
  );
}
