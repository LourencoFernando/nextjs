import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Called middleware before Next.js 16. It runs on the server before the route,
// and next() lets the request continue.
export function proxy(request: NextRequest) {
  console.log(request);
  return NextResponse.next();
}

// Only runs for this exact path. "/news/:path*" would include the articles.
export const config = {
  matcher: "/news",
};
