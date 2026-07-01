// middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Look for the cookie by name
  const adminCookie = request.cookies.get('admin-token');
  const { pathname } = request.nextUrl;

  // 1. Allow access to login page
  if (pathname === '/admin/login') {
    return NextResponse.next();
  }

  // 2. Protect all routes under /admin
  if (pathname.startsWith('/admin')) {
    if (!adminCookie) {
      // Redirect to login if cookie is missing
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/bookings', '/admin/dashboard'], // Specifically list the pages, NOT /admin/:path*
};