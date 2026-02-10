import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import {
  validators,
  sanitizers,
  securityHeaders,
  auth,
  errorHandling,
} from "@/lib/security";
import { passwordUtils, jwtUtils } from "@/lib/server-auth";

// Helper function to create Supabase client (lazy initialization to avoid build-time errors)
function getSupabaseClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );
}

export async function POST(request: NextRequest) {
  const supabase = getSupabaseClient();
  const startTime = Date.now();
  const clientIP =
    request.headers.get("x-forwarded-for") ||
    request.headers.get("x-real-ip") ||
    "unknown";

  try {
    // Parse request body
    const body = await request.json();
    const { username, password } = body;

    // Input validation
    if (!username || !password) {
      return NextResponse.json(
        { error: "Korisničko ime i lozinka su obavezni" },
        {
          status: 400,
          headers: securityHeaders.getHeaders(),
        },
      );
    }

    // Validate and sanitize inputs
    if (!validators.text(username, 3, 50)) {
      return NextResponse.json(
        { error: "Korisničko ime mora imati između 3 i 50 znakova" },
        {
          status: 400,
          headers: securityHeaders.getHeaders(),
        },
      );
    }

    if (!validators.text(password, 6, 100)) {
      return NextResponse.json(
        { error: "Lozinka mora imati između 6 i 100 znakova" },
        {
          status: 400,
          headers: securityHeaders.getHeaders(),
        },
      );
    }

    const sanitizedUsername = sanitizers.text(username);

    // Query admin user from database
    const { data: adminUser, error: userError } = await supabase
      .from("admin_users")
      .select("id, username, password_hash, is_active")
      .eq("username", sanitizedUsername)
      .single();

    if (userError || !adminUser) {
      // Log failed login attempt
      errorHandling.logSecurityEvent("ADMIN_LOGIN_FAILED", {
        username: sanitizedUsername,
        ip: clientIP,
        reason: "user_not_found",
      });

      return NextResponse.json(
        { error: "Neispravno korisničko ime ili lozinka" },
        {
          status: 401,
          headers: securityHeaders.getHeaders(),
        },
      );
    }

    // Check if user is active
    if (!adminUser.is_active) {
      errorHandling.logSecurityEvent("ADMIN_LOGIN_FAILED", {
        username: sanitizedUsername,
        ip: clientIP,
        reason: "user_inactive",
      });

      return NextResponse.json(
        { error: "Račun je deaktiviran" },
        {
          status: 401,
          headers: securityHeaders.getHeaders(),
        },
      );
    }

    // Verify password using bcrypt
    const passwordMatch = await passwordUtils.verifyPassword(password, adminUser.password_hash);

    if (!passwordMatch) {
      errorHandling.logSecurityEvent("ADMIN_LOGIN_FAILED", {
        username: sanitizedUsername,
        ip: clientIP,
        reason: "invalid_password",
      });

      return NextResponse.json(
        { error: "Neispravno korisničko ime ili lozinka" },
        {
          status: 401,
          headers: securityHeaders.getHeaders(),
        },
      );
    }

    // Generate JWT token with user information
    const sessionToken = jwtUtils.generateToken({
      userId: adminUser.id,
      username: adminUser.username,
      role: 'admin',
      iat: Math.floor(Date.now() / 1000)
    }, '2h');

    // Log successful login
    errorHandling.logSecurityEvent("ADMIN_LOGIN_SUCCESS", {
      username: sanitizedUsername,
      ip: clientIP,
      duration: Date.now() - startTime,
    });

    // Return success response
    const response = NextResponse.json(
      {
        success: true,
        message: "Prijava uspješna",
        user: {
          id: adminUser.id,
          username: adminUser.username,
        },
        token: sessionToken,
        expiresIn: "2h",
      },
      {
        status: 200,
        headers: {
          ...securityHeaders.getHeaders(),
          "Set-Cookie": `admin_token=${sessionToken}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=7200`,
        },
      },
    );

    return response;
  } catch (error) {
    console.error("Admin auth error:", error);

    errorHandling.logSecurityEvent("ADMIN_AUTH_ERROR", {
      ip: clientIP,
      error: error instanceof Error ? error.message : "Unknown error",
      duration: Date.now() - startTime,
    });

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
  // Health check for auth endpoint
  return NextResponse.json(
    {
      status: "healthy",
      service: "admin-auth",
      timestamp: new Date().toISOString(),
    },
    {
      headers: securityHeaders.getHeaders(),
    },
  );
}

export async function DELETE(request: NextRequest) {
  // Logout endpoint
  try {
    const response = NextResponse.json(
      {
        success: true,
        message: "Odjava uspješna",
      },
      {
        status: 200,
        headers: {
          ...securityHeaders.getHeaders(),
          "Set-Cookie":
            "admin_token=; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=0",
        },
      },
    );

    return response;
  } catch (error) {
    return NextResponse.json(
      { error: "Greška pri odjavi" },
      {
        status: 500,
        headers: securityHeaders.getHeaders(),
      },
    );
  }
}
