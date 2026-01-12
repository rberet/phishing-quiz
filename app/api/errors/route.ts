import { NextRequest, NextResponse } from "next/server";
import { securityHeaders, rateLimiting, errorHandling } from "@/lib/security";

// Error log storage (in production, use a proper logging service)
const errorLogs: Array<{
  id: string;
  timestamp: string;
  error: any;
  errorInfo?: any;
  userAgent?: string;
  url?: string;
  type?: string;
}> = [];

export async function POST(request: NextRequest) {
  const startTime = Date.now();
  const clientIP =
    request.headers.get("x-forwarded-for") ||
    request.headers.get("x-real-ip") ||
    "unknown";

  try {
    // Rate limiting for error logging
    const rateLimitResult = rateLimiting.checkLimit(
      `${clientIP}:errors`,
      20,
      60000,
    ); // 20 errors per minute

    if (!rateLimitResult.allowed) {
      return NextResponse.json(
        { error: "Too many error reports. Please try again later." },
        {
          status: 429,
          headers: securityHeaders.getHeaders(),
        },
      );
    }

    const body = await request.json();
    const { error, errorInfo, userAgent, url, type = "react" } = body;

    // Validate required fields
    if (!error || !error.message) {
      return NextResponse.json(
        { error: "Invalid error data" },
        {
          status: 400,
          headers: securityHeaders.getHeaders(),
        },
      );
    }

    // Create error log entry
    const errorLog = {
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
      error: {
        message: error.message,
        name: error.name || "Error",
        stack: error.stack || "",
      },
      errorInfo: errorInfo || null,
      userAgent: userAgent || "unknown",
      url: url || "unknown",
      type,
      ip: clientIP,
    };

    // Store error log
    errorLogs.push(errorLog);

    // Keep only last 1000 errors to prevent memory issues
    if (errorLogs.length > 1000) {
      errorLogs.splice(0, errorLogs.length - 1000);
    }

    // Log to console for development
    if (process.env.NODE_ENV === "development") {
      console.error("Client Error Report:", errorLog);
    }

    // In production, you would send this to a proper logging service
    if (process.env.NODE_ENV === "production") {
      // Example: Send to Sentry, LogRocket, or similar service
      // await sendToLoggingService(errorLog);

      // For now, just log to console with structured format
      console.error("PRODUCTION_ERROR:", JSON.stringify(errorLog));
    }

    // Log security event for suspicious errors
    if (
      error.message.includes("script") ||
      error.message.includes("xss") ||
      error.message.includes("injection")
    ) {
      errorHandling.logSecurityEvent("SUSPICIOUS_ERROR", {
        ip: clientIP,
        errorMessage: error.message,
        url,
        userAgent,
      });
    }

    return NextResponse.json(
      {
        success: true,
        id: errorLog.id,
        message: "Error logged successfully",
      },
      {
        status: 200,
        headers: securityHeaders.getHeaders(),
      },
    );
  } catch (error) {
    console.error("Error logging failed:", error);

    return NextResponse.json(
      {
        error: errorHandling.sanitizeError(error),
        details:
          process.env.NODE_ENV === "development"
            ? (error as Error).message
            : undefined,
      },
      {
        status: 500,
        headers: securityHeaders.getHeaders(),
      },
    );
  }
}

export async function GET(request: NextRequest) {
  const clientIP =
    request.headers.get("x-forwarded-for") ||
    request.headers.get("x-real-ip") ||
    "unknown";

  try {
    // This endpoint should be protected in production
    // For now, return basic error statistics
    const recentErrors = errorLogs.filter(
      (log) =>
        new Date(log.timestamp).getTime() > Date.now() - 24 * 60 * 60 * 1000, // Last 24 hours
    );

    const errorStats = {
      total: errorLogs.length,
      recent24h: recentErrors.length,
      byType: recentErrors.reduce(
        (acc, log) => {
          acc[log.type || "unknown"] = (acc[log.type || "unknown"] || 0) + 1;
          return acc;
        },
        {} as Record<string, number>,
      ),
      byUrl: recentErrors.reduce(
        (acc, log) => {
          const url = new URL(log.url || "/").pathname;
          acc[url] = (acc[url] || 0) + 1;
          return acc;
        },
        {} as Record<string, number>,
      ),
    };

    return NextResponse.json(
      {
        status: "healthy",
        stats: errorStats,
        timestamp: new Date().toISOString(),
      },
      {
        headers: securityHeaders.getHeaders(),
      },
    );
  } catch (error) {
    console.error("Error stats failed:", error);

    return NextResponse.json(
      {
        error: errorHandling.sanitizeError(error),
        details:
          process.env.NODE_ENV === "development"
            ? (error as Error).message
            : undefined,
      },
      {
        status: 500,
        headers: securityHeaders.getHeaders(),
      },
    );
  }
}
