import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getToken } from 'next-auth/jwt';

export async function middleware(request: NextRequest) {
  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET
  });

  const { pathname } = request.nextUrl;

  // Public routes that don't require authentication
  if (pathname === '/login' || pathname.startsWith('/api/auth')) {
    return NextResponse.next();
  }

  // Health check endpoint - public
  if (pathname === '/api/health') {
    return NextResponse.next();
  }

  // Redirect to login if not authenticated
  if (!token) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('callbackUrl', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Debug logging
  console.log('[Middleware] Path:', pathname, 'Role:', token.role, 'Token:', JSON.stringify(token));

  // Super Admin routes protection
  if (pathname.startsWith('/super-admin') || pathname.startsWith('/api/super-admin')) {
    if (token.role !== 'SUPER_ADMIN') {
      console.log('[Middleware] BLOCKED - Expected SUPER_ADMIN, got:', token.role);
      return NextResponse.json(
        { error: 'Unauthorized - Super Admin access required' },
        { status: 403 }
      );
    }
    console.log('[Middleware] ALLOWED - Super Admin access granted');
  }

  // Admin routes protection (allow SUPER_ADMIN too)
  if (pathname.startsWith('/admin') || pathname.startsWith('/api/admin')) {
    if (token.role !== 'ADMIN' && token.role !== 'SUPER_ADMIN') {
      return NextResponse.json(
        { error: 'Unauthorized - Admin access required' },
        { status: 403 }
      );
    }
  }

  // Developer routes protection (billing management)
  if (pathname.startsWith('/developer') || pathname.startsWith('/api/developer')) {
    if (token.role !== 'DEVELOPER') {
      return NextResponse.json(
        { error: 'Unauthorized - Developer access required' },
        { status: 403 }
      );
    }
  }

  // Billing routes protection (only ADMIN and DEVELOPER)
  if (pathname.startsWith('/billing') || pathname.startsWith('/api/billing')) {
    if (token.role !== 'ADMIN' && token.role !== 'DEVELOPER') {
      return NextResponse.json(
        { error: 'Unauthorized - Billing access restricted to Admin and Developer only' },
        { status: 403 }
      );
    }
  }

  // Distributor routes protection (allow SUPER_ADMIN for testing/support)
  if (pathname.startsWith('/distributor') || pathname.startsWith('/api/distributor')) {
    if (token.role !== 'DISTRIBUTOR' && token.role !== 'SUPER_ADMIN') {
      return NextResponse.json(
        { error: 'Unauthorized - Distributor access required' },
        { status: 403 }
      );
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/super-admin/:path*',
    '/admin/:path*',
    '/distributor/:path*',
    '/developer/:path*',
    '/billing/:path*',
    '/api/super-admin/:path*',
    '/api/admin/:path*',
    '/api/distributor/:path*',
    '/api/developer/:path*',
    '/api/billing/:path*',
    '/api/health',
  ],
};
