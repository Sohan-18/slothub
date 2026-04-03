import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// This function can be marked `async` if using `await` inside
export async function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;
  
  // Define public paths that don't require authentication
  const publicPaths = [
    '/', 
    '/auth/login', 
    '/auth/register', 
    '/resources',
    '/api/auth/login',
    '/api/auth/register'
  ];
  
  const isPublicPath = publicPaths.some(pp => 
    path === pp || 
    (pp !== '/' && path.startsWith(pp + '/'))
  );
  
  // Check if path is public or an API route (let API routes handle their own auth)
  if (isPublicPath || path.startsWith('/api/')) {
    return NextResponse.next();
  }
  
  // For frontend routes, let the CustomAuthProvider handle authentication
  // We'll redirect only if there's no user data in localStorage, but that check
  // needs to be done client-side
  
  // Allow the request - client-side auth will handle redirects
  return NextResponse.next();
}

// See "Matching Paths" below to learn more
export const config = {
  matcher: [
    '/dashboard/:path*',
    // Remove API matching since API routes handle their own authentication
  ],
};
