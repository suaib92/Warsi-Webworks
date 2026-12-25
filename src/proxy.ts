import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Strip legacy ?page=N pagination without infinite redirect loops (next.config redirects preserve query strings).
export function proxy(request: NextRequest) {
  if (request.nextUrl.searchParams.has("page")) {
    const url = request.nextUrl.clone();
    url.searchParams.delete("page");
    return NextResponse.redirect(url, 308);
  }
  return NextResponse.next();
}

export const config = {
  matcher: "/blog",
};
