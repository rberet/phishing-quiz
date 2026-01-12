import { NextRequest, NextResponse } from "next/server";
import { securityHeaders, rateLimiting } from "./lib/security";

// Rate limiting for different endpoints
const RATE_LIMITS = {
  "/api/send-email": { requests: 5, windowMs: 60000 }, // 5 requests per minute
  "/api/admin": { requests: 100, windowMs: 60000 }, // 100 requests per minute
  "/api/quiz": { requests: 20, windowMs: 60000 }, // 20 requests per minute
  default: { requests: 60, windowMs: 60000 }, // 60 requests per minute
};

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const clientIP =
    request.headers.get("x-forwarded-for") ||
    request.headers.get("x-real-ip") ||
    "unknown";

  // Get rate limit config for this path
  let rateLimitConfig = RATE_LIMITS.default;
  for (const [path, config] of Object.entries(RATE_LIMITS)) {
    if (pathname.startsWith(path)) {
      rateLimitConfig = config;
      break;
    }
  }

  // Check rate limiting
  const rateLimitResult = rateLimiting.checkLimit(
    `${clientIP}:${pathname}`,
    rateLimitConfig.requests,
    rateLimitConfig.windowMs,
  );

  if (!rateLimitResult.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      {
        status: 429,
        headers: {
          "Retry-After": Math.ceil(
            (rateLimitResult.resetTime - Date.now()) / 1000,
          ).toString(),
          "X-RateLimit-Limit": rateLimitConfig.requests.toString(),
          "X-RateLimit-Remaining": "0",
          "X-RateLimit-Reset": rateLimitResult.resetTime.toString(),
        },
      },
    );
  }

  // Create response
  const response = NextResponse.next();

  // Add security headers
  const security = securityHeaders.getHeaders();
  Object.entries(security).forEach(([key, value]) => {
    response.headers.set(key, value);
  });

  // Add rate limit headers
  response.headers.set(
    "X-RateLimit-Limit",
    rateLimitConfig.requests.toString(),
  );
  response.headers.set(
    "X-RateLimit-Remaining",
    rateLimitResult.remaining.toString(),
  );
  response.headers.set(
    "X-RateLimit-Reset",
    rateLimitResult.resetTime.toString(),
  );

  // Add custom headers for security monitoring
  response.headers.set("X-Request-ID", crypto.randomUUID());
  response.headers.set("X-Response-Time", Date.now().toString());

  // Log suspicious activity
  if (rateLimitResult.remaining < rateLimitConfig.requests * 0.2) {
    console.warn(
      `[RATE_LIMIT] High usage detected: ${clientIP} on ${pathname}`,
      {
        remaining: rateLimitResult.remaining,
        limit: rateLimitConfig.requests,
        resetTime: new Date(rateLimitResult.resetTime).toISOString(),
      },
    );
  }

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
