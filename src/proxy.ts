// import type { NextRequest } from "next/server";
// import { NextResponse } from "next/server";
import { auth } from "./lib/auth";

// export function proxy(request: NextRequest) {
//   console.log(request);

//   return NextResponse.redirect(new URL("/about", request.url));
// }

export const proxy = auth;

export const config = {
  matcher: ["/account"],
};
