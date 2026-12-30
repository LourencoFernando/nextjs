import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "Next.js Page Routing & Rendering",
  description: "Learn how to route to different pages.",
};

type RootLayoutProps = {
  children: React.ReactNode;
};

// One of two root layouts, so it renders its own <html> and <body>. There is no
// app/layout.tsx: (marketing) and (content) are route groups, which don't
// change the URL.
export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
