
import {NextResponse, NextRequest} from 'next/server';
export {default} from 'next-auth/middleware';
import { getToken } from "next-auth/jwt";
export async function middleware(req: NextRequest) {
  const token = await getToken({ req });
  const url = req.nextUrl;

  // If authenticated, redirect away from login/signup only
  if (
    token &&
    (url.pathname === '/' ||
     url.pathname.startsWith('/sign-in') ||
     url.pathname.startsWith('/sign-up') ||
     url.pathname.startsWith('/verify'))
  ) {
    return NextResponse.redirect(new URL('/dashboard', req.url));
  }

  // If not authenticated, protect dashboard
  if (!token && url.pathname.startsWith('/dashboard')) {
    return NextResponse.redirect(new URL('/sign-in', req.url));
  }

  // Otherwise continue
  return NextResponse.next();
}
