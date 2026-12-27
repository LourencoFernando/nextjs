// Next.js requires error files to be Client Components, because React error
// boundaries run in the browser.
"use client";

export default function Error() {
  return (
    <main className="error">
      <h1>An error occurred!</h1>
      <p>Failed to fetch meal data. Please try again later.</p>
    </main>
  );
}
