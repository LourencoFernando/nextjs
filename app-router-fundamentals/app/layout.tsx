// Root layout: a Server Component (the App Router default), so it runs on the
// server and needs no "use client". It wraps every route in <html> and <body>.
import type { Metadata } from "next";
import "./globals.css";

// Typing `metadata` as `Metadata` makes TypeScript check the field names
// Next.js reads to build the <head> (title, description, ...).
export const metadata: Metadata = {
  title: "App Router Fundamentals",
  description: "Practice app for Next.js App Router basics.",
};

// `children` is whatever page or nested layout matches the current URL.
// React.ReactNode accepts anything React can render.
type RootLayoutProps = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

/*
 * Use cases and architectural decisions
 *
 * - Use the root layout for what every route shares: the <html> and <body>
 *   tags, global CSS, and default metadata. A real app might add its main
 *   navigation here.
 * - A layout stays mounted when you navigate between its pages, so shared UI
 *   isn't rebuilt. Anything that belongs to only some pages, like this app's
 *   Header, is better in those pages or in a nested layout.
 * - Keeping it a Server Component lets it export `metadata`, which a
 *   "use client" file can't do. Interactive parts, such as a menu toggle, can be
 *   small Client Components rendered inside it.
 * - `metadata` here is static and applies to every route. A page can override
 *   it, or use `generateMetadata` when the title depends on data.
 */
