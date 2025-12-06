import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Simple rate limiting for API routes
const rateLimit = new Map<string, { count: number; resetTime: number }>()

export function middleware(request: NextRequest) {
  // Only apply to API routes
  if (request.nextUrl.pathname.startsWith('/api/')) {
    const ip = request.ip || 'unknown'
    const now = Date.now()
    const limit = 10 // requests
    const window = 60000 // 1 minute

    const record = rateLimit.get(ip)

    if (record && record.resetTime > now) {
      if (record.count >= limit) {
        return NextResponse.json(
          { error: 'Too many requests' },
          { status: 429 }
        )
      }
      record.count++
    } else {
      rateLimit.set(ip, { count: 1, resetTime: now + window })
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: '/api/:path*',
}

