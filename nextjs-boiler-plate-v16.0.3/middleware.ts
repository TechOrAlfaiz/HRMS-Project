import { NextRequest, NextResponse } from "next/server";

// Simplified middleware for mock data app - no auth required
export function middleware(req: NextRequest) {
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next|favicon.ico|api).*)"],
};