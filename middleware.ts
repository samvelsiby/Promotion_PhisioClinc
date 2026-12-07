import { NextRequest, NextResponse } from 'next/server'

// Malformed internal links once produced addresses with a whole URL nested inside
// the path, for example
//   /https:/www.promotionphysiotherapy.ca/blogs/<post>/<another-post>
// Those pages never existed. Answer 410 Gone so search engines drop them quickly
// instead of retrying them as ordinary 404s.
const GONE_PAGE = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>Page removed | Pro-Motion Physiotherapy</title></head><body><h1>This page has been removed</h1><p><a href="/">Go to the Pro-Motion Physiotherapy home page</a></p></body></html>`

function isJunkPath(pathname: string): boolean {
  let path = pathname
  try {
    path = decodeURIComponent(pathname)
  } catch {
    // Keep the raw path when it is not valid percent-encoding.
  }
  path = path.toLowerCase()
  if (/^\/+https?:/.test(path)) return true
  if (path.includes('promotionphysiotherapy.ca')) return true
  return path.split('/blogs/').length > 2
}

export function middleware(request: NextRequest) {
  if (!isJunkPath(request.nextUrl.pathname)) return NextResponse.next()
  return new NextResponse(GONE_PAGE, {
    status: 410,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'X-Robots-Tag': 'noindex',
      'Cache-Control': 'public, max-age=3600',
    },
  })
}

export const config = {
  // Skip build assets and API routes; every page-like path is checked.
  matcher: ['/((?!_next/|api/).*)'],
}
