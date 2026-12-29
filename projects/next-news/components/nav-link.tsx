// usePathname needs a Client Component. Keeping it here lets MainHeader stay
// on the server.
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavLinkProps = {
  // Link also accepts a URL object, but startsWith() below needs a string.
  href: string;
  children: React.ReactNode;
};

export default function NavLink({ href, children }: NavLinkProps) {
  const path = usePathname();

  return (
    <Link href={href} className={path.startsWith(href) ? "active" : undefined}>
      {children}
    </Link>
  );
}
