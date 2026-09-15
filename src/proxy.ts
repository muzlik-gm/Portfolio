import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { rateLimitMiddleware, sanitizationMiddleware } from '@/lib/middleware';
import { verifyToken } from '@/lib/auth';

export async function proxy(request: NextRequest) {
  // Apply rate limiting
  const rateLimitResponse = rateLimitMiddleware(request);
  if (rateLimitResponse.status === 429) {
    return rateLimitResponse;
  }

  // Apply input sanitization
  const sanitizationResponse = sanitizationMiddleware(request);
  if (sanitizationResponse.status === 413) {
    return sanitizationResponse;
  }

  // Check if the request is for admin routes (except login)
  if (request.nextUrl.pathname.startsWith('/admin') &&
       !request.nextUrl.pathname.startsWith('/admin/login')) {

     // Check for token in httpOnly cookie
     const token = request.cookies.get('adminToken')?.value;
     if (!token) {
       return NextResponse.redirect(new URL('/admin/login', request.url));
     }

     try {
        const user = await verifyToken(token);
        if (!user) {
          const response = NextResponse.redirect(new URL('/admin/login', request.url));
          response.cookies.delete('adminToken');
          return response;
        }

        return NextResponse.next();
     } catch {
       const response = NextResponse.redirect(new URL('/admin/login', request.url));
       response.cookies.delete('adminToken');
       return response;
     }
   }

   return NextResponse.next();
 }

export const config = {
  matcher: [
    '/api/:path*',
    '/admin/:path*'
  ]
};