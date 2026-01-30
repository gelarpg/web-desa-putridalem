import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const API_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  'https://api.klipaa.id/api' // fallback safety

export async function middleware(req: NextRequest) {
  /**
   * ==============================
   * 1. DISABLE MIDDLEWARE IN LOCAL
   * ==============================
   */
  if (process.env.NODE_ENV === 'development') {
    return NextResponse.next()
  }

  const pathname = req.nextUrl.pathname

  /**
   * ==============================
   * 2. SKIP STATIC / ASSET ROUTES
   * ==============================
   */
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/favicon') ||
    pathname.match(/\.(png|jpg|jpeg|svg|webp|gif)$/) ||
    pathname === '/503'
  ) {
    return NextResponse.next()
  }

  /**
   * ==============================
   * 3. MAINTENANCE CHECK (PROD)
   * ==============================
   */
  try {
    const res = await fetch(`${API_URL}/v1/app-info`, {
      cache: 'no-store',
      headers: {
        Accept: 'application/json',
      },
    })

    if (!res.ok) {
      return NextResponse.redirect(new URL('/503', req.url))
    }

    const data = await res.json()

    if (data?.maintenance === true) {
      return NextResponse.redirect(new URL('/503', req.url))
    }

    return NextResponse.next()
  } catch (error) {
    // fallback safety: if API down → maintenance
    return NextResponse.redirect(new URL('/503', req.url))
  }
}

/**
 * ==============================
 * 4. MATCHER CONFIG
 * ==============================
 */
export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
}
