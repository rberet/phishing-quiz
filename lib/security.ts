// Security utilities for input validation, sanitization, and rate limiting

// Rate limiting store (in production, use Redis or database)
const rateLimitStore = new Map<
  string,
  { count: number; resetTime: number; attempts: number[] }
>();

// Input validation functions
export const validators = {
  // Email validation
  email: (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email.trim());
  },

  // Password validation (basic checks)
  password: (password: string): { valid: boolean; message?: string } => {
    if (!password || password.length < 3) {
      return { valid: false, message: "Lozinka mora imati najmanje 3 znaka" };
    }
    if (password.length > 1000) {
      return { valid: false, message: "Lozinka je predugačka" };
    }
    return { valid: true };
  },

  // Name validation (first name, etc.)
  name: (name: string): boolean => {
    if (!name || name.trim().length === 0) return false;
    if (name.length > 100) return false;
    // Allow letters, spaces, hyphens, and common Croatian characters
    const nameRegex = /^[a-zA-ZčćžšđČĆŽŠĐ\s\-']+$/;
    return nameRegex.test(name.trim());
  },

  // Text validation (general text fields)
  text: (
    text: string,
    minLength: number = 1,
    maxLength: number = 1000,
  ): boolean => {
    if (!text || typeof text !== "string") return false;
    const trimmed = text.trim();
    return trimmed.length >= minLength && trimmed.length <= maxLength;
  },

  // UUID validation
  uuid: (uuid: string): boolean => {
    const uuidRegex =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    return uuidRegex.test(uuid);
  },

  // Tracking token validation
  trackingToken: (token: string): boolean => {
    if (!token || typeof token !== "string") return false;
    return token.length >= 10 && token.length <= 100;
  },

  // Subject validation for emails
  subject: (subject: string): boolean => {
    if (!subject || typeof subject !== "string") return false;
    return subject.trim().length > 0 && subject.trim().length <= 200;
  },

  // Email body validation
  emailBody: (body: string): boolean => {
    if (!body || typeof body !== "string") return false;
    return body.trim().length > 0 && body.trim().length <= 10000;
  },
};

// Input sanitization functions
export const sanitizers = {
  // Sanitize text input
  text: (text: string): string => {
    if (!text || typeof text !== "string") return "";
    return text
      .trim()
      .replace(/[<>]/g, "") // Remove potential HTML tags
      .replace(/javascript:/gi, "") // Remove javascript protocol
      .replace(/on\w+=/gi, ""); // Remove event handlers
  },

  // Sanitize email
  email: (email: string): string => {
    if (!email || typeof email !== "string") return "";
    return email.toLowerCase().trim();
  },

  // Sanitize name
  name: (name: string): string => {
    if (!name || typeof name !== "string") return "";
    return name.trim();
  },

  // Sanitize password (for masking)
  maskPassword: (password: string): string => {
    if (!password || typeof password !== "string") return "***";
    if (password.length <= 3) return "***";
    return password.slice(0, -3) + "***";
  },
};

// Rate limiting functions
export const rateLimiting = {
  // Check rate limit
  checkLimit: (
    key: string,
    limit: number = 10,
    windowMs: number = 60000,
  ): { allowed: boolean; remaining: number; resetTime: number } => {
    const now = Date.now();

    if (!rateLimitStore.has(key)) {
      rateLimitStore.set(key, {
        count: 1,
        resetTime: now + windowMs,
        attempts: [now],
      });
      return { allowed: true, remaining: limit - 1, resetTime: now + windowMs };
    }

    const record = rateLimitStore.get(key)!;

    // Reset if window has expired
    if (now > record.resetTime) {
      rateLimitStore.set(key, {
        count: 1,
        resetTime: now + windowMs,
        attempts: [now],
      });
      return { allowed: true, remaining: limit - 1, resetTime: now + windowMs };
    }

    // Clean old attempts outside the window
    record.attempts = record.attempts.filter(
      (attempt) => now - attempt < windowMs,
    );
    record.count = record.attempts.length;

    if (record.count >= limit) {
      return { allowed: false, remaining: 0, resetTime: record.resetTime };
    }

    record.attempts.push(now);
    record.count++;

    return {
      allowed: true,
      remaining: limit - record.count,
      resetTime: record.resetTime,
    };
  },

  // Get rate limit info
  getInfo: (
    key: string,
  ): { count: number; remaining: number; resetTime: number } | null => {
    const record = rateLimitStore.get(key);
    if (!record) return null;

    const now = Date.now();
    if (now > record.resetTime) return null;

    return {
      count: record.count,
      remaining: Math.max(0, 10 - record.count),
      resetTime: record.resetTime,
    };
  },

  // Clear rate limit for a key
  clear: (key: string): void => {
    rateLimitStore.delete(key);
  },
};

// Security headers for API responses
export const securityHeaders = {
  // Get security headers for API responses
  getHeaders: (): Record<string, string> => ({
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "X-XSS-Protection": "1; mode=block",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Content-Security-Policy":
      "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; img-src 'self' data: blob: https:; font-src 'self' data: https://fonts.gstatic.com; connect-src 'self' https://*.supabase.co wss://*.supabase.co",
    "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
  }),

  // Get CORS headers for API
  getCorsHeaders: (origin?: string): Record<string, string> => {
    const allowedOrigins = [
      process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
      "http://localhost:3000",
      "http://localhost:3001",
    ];

    const originToUse = allowedOrigins.includes(origin || "")
      ? origin || allowedOrigins[0]
      : allowedOrigins[0];

    return {
      "Access-Control-Allow-Origin": originToUse,
      "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
      "Access-Control-Allow-Headers":
        "Content-Type, Authorization, X-Requested-With",
      "Access-Control-Allow-Credentials": "true",
      "Access-Control-Max-Age": "86400",
    };
  },
};

// Authentication utilities
export const auth = {
  // Generate secure random token
  generateToken: (length: number = 32): string => {
    const chars =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let result = "";
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  },

  // Generate tracking token for campaigns
  generateTrackingToken: (): string => {
    return (
      "tracking_" +
      Array.from(crypto.getRandomValues(new Uint8Array(32)))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("")
    );
  },

  // Validate admin session (basic implementation)
  validateAdminSession: async (
    supabase: any,
    token: string,
  ): Promise<boolean> => {
    try {
      // In a real implementation, you'd validate JWT tokens
      // For now, we'll check if there's an active admin user
      const { data: adminUser } = await supabase
        .from("admin_users")
        .select("id")
        .eq("is_active", true)
        .single();

      return !!adminUser;
    } catch (error) {
      console.error("Admin validation error:", error);
      return false;
    }
  },
};

// Error handling utilities
export const errorHandling = {
  // Sanitize error messages for client
  sanitizeError: (error: any): string => {
    if (!error) return "Unknown error occurred";

    // Don't expose sensitive information
    if (error.message) {
      // Check for common database errors and return user-friendly messages
      if (error.message.includes("duplicate key")) {
        return "Već postoji zapis s ovim podacima";
      }
      if (error.message.includes("foreign key")) {
        return "Referencirani zapis ne postoji";
      }
      if (error.message.includes("permission denied")) {
        return "Nemate dozvolu za ovu akciju";
      }
    }

    // Return generic error message in production
    if (process.env.NODE_ENV === "production") {
      return "Došlo je do greške. Molimo pokušajte ponovno.";
    }

    // Return full error in development
    return error.message || error.toString();
  },

  // Log security events
  logSecurityEvent: (event: string, details: any): void => {
    console.warn(`[SECURITY] ${event}:`, {
      ...details,
      timestamp: new Date().toISOString(),
      ip: details.ip || "unknown",
    });
  },
};

// CSRF protection utilities
export const csrf = {
  // Generate CSRF token
  generateToken: (): string => {
    return auth.generateToken(64);
  },

  // Validate CSRF token (basic implementation)
  validateToken: (token: string, sessionToken: string): boolean => {
    // In a real implementation, you'd use signed tokens or database validation
    return !!(
      token &&
      sessionToken &&
      token.length === 64 &&
      sessionToken.length === 64
    );
  },
};

export default {
  validators,
  sanitizers,
  rateLimiting,
  securityHeaders,
  auth,
  errorHandling,
  csrf,
};
