// middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;

  // Define dashboard routes
  const dashboardRoutes = [
    '/dashboard',
    '/website-analysis',
    '/seo',
    '/aeo',
    '/content',
    '/scheduler',
    '/inquiries',
    '/crm',
    '/analytics',
    '/pricing'
  ];

  const isDashboardRoute = dashboardRoutes.some(route => path === route || path.startsWith(route + '/'));

  if (isDashboardRoute) {
    // Check for Supabase session or mock session cookie
    const hasSession = request.cookies.has('growthpilot-session');
    
    if (!hasSession) {
      // Redirect to login page
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('redirectTo', path);
      return NextResponse.redirect(loginUrl);
    }
  }

  // Redirect authenticated user away from login/register to dashboard
  if (path === '/login' || path === '/register') {
    const hasSession = request.cookies.has('growthpilot-session');
    if (hasSession) {
      return NextResponse.redirect(new URL('/dashboard', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
