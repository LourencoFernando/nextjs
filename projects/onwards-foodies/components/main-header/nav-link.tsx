// usePathname needs a Client Component. Keeping it here lets MainHeader stay
// on the server.
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import classes from "./nav-link.module.css";

type NavLinkProps = {
  // Link also accepts a URL object, but startsWith() below needs a string.
  href: string;
  children: React.ReactNode;
};

export default function NavLink({ href, children }: NavLinkProps) {
  const path = usePathname();

  return (
    <Link
      href={href}
      className={
        path.startsWith(href)
          ? `${classes.link} ${classes.active}`
          : classes.link
      }
    >
      {children}
    </Link>
  );
}

/*
 * Use cases and architectural decisions
 *
 * - Use a small Client Component like this for one interactive part of a server
 *   layout, such as an active link, menu button, or theme switch.
 * - The root layout doesn't re-render on navigation, so the server can't keep
 *   the active link up to date. usePathname updates it in the browser.
 * - startsWith() also highlights nested routes, such as /meals/share, but it
 *   would match /meals-archive too, and "/" would match every route.
 */
