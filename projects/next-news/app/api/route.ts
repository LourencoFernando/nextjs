import type { NextRequest } from "next/server";

// Runs only on the server. The function name is the HTTP method it handles.
// NextRequest is the standard Request plus helpers such as nextUrl and cookies.
export function GET(request: NextRequest) {
  console.log(request);

  // return Response.json();
  return new Response("Hello!");
}

// export function POST(request) {}
