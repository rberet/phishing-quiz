import { NextRequest } from "next/server";
import nodemailer from "nodemailer";
import {
  validators,
  sanitizers,
  securityHeaders,
  errorHandling,
} from "@/lib/security";
import { serverRateLimiting } from "@/lib/server-security";

export async function POST(request: NextRequest) {
  const startTime = Date.now();
  const clientIP =
    request.headers.get("x-forwarded-for") ||
    request.headers.get("x-real-ip") ||
    "unknown";

  try {
    // Rate limiting using security utilities
    const rateLimitResult = await serverRateLimiting.checkLimit(
      `${clientIP}:send-email`,
      5,
      60000,
    );

    if (!rateLimitResult.allowed) {
      errorHandling.logSecurityEvent("RATE_LIMIT_EXCEEDED", {
        ip: clientIP,
        endpoint: "send-email",
        resetTime: rateLimitResult.resetTime,
      });

      return Response.json(
        { error: "Too many requests. Please try again later." },
        {
          status: 429,
          headers: {
            ...securityHeaders.getHeaders(),
            "Retry-After": Math.ceil(
              (rateLimitResult.resetTime - Date.now()) / 1000,
            ).toString(),
          },
        },
      );
    }

    const body = await request.json();
    const { recipients, subject, emailBody, smtpConfig, campaignType } = body;

    // Input validation using security utilities
    if (!recipients || !subject || !emailBody || !smtpConfig) {
      return Response.json(
        {
          error:
            "Missing required fields: recipients, subject, emailBody, or smtpConfig",
        },
        {
          status: 400,
          headers: securityHeaders.getHeaders(),
        },
      );
    }

    // Validate email recipients
    if (!Array.isArray(recipients) || recipients.length === 0) {
      return Response.json(
        { error: "Invalid recipients format or data" },
        {
          status: 400,
          headers: securityHeaders.getHeaders(),
        },
      );
    }

    // Validate each recipient
    for (const recipient of recipients) {
      if (
        !recipient ||
        !validators.email(recipient.email) ||
        !validators.name(recipient.first_name) ||
        !validators.trackingToken(recipient.tracking_token)
      ) {
        return Response.json(
          { error: "Invalid recipient data: email, name, or tracking token" },
          {
            status: 400,
            headers: securityHeaders.getHeaders(),
          },
        );
      }
    }

    // Validate email content
    if (!validators.subject(subject) || !validators.emailBody(emailBody)) {
      return Response.json(
        {
          error:
            "Invalid email content. Subject must be 1-200 chars, body 1-10000 chars",
        },
        {
          status: 400,
          headers: securityHeaders.getHeaders(),
        },
      );
    }

    // Validate SMTP config
    if (
      !smtpConfig.host ||
      !smtpConfig.port ||
      !smtpConfig.username ||
      !smtpConfig.password ||
      !smtpConfig.from_email ||
      !smtpConfig.from_name
    ) {
      return Response.json(
        { error: "Invalid SMTP configuration" },
        {
          status: 400,
          headers: securityHeaders.getHeaders(),
        },
      );
    }

    // Create transporter using provided SMTP configuration
    const transporter = nodemailer.createTransport({
      host: sanitizers.text(smtpConfig.host),
      port: parseInt(sanitizers.text(smtpConfig.port)),
      secure: smtpConfig.port === "465", // true for 465, false for other ports
      auth: {
        user: sanitizers.text(smtpConfig.username),
        pass: smtpConfig.password, // Don't sanitize password
      },
      tls: {
        rejectUnauthorized: false, // Allow self-signed certificates
      },
    });

    // Verify the connection works
    try {
      await transporter.verify();
      console.log("SMTP connection verified successfully");
    } catch (verifyError) {
      console.error("SMTP verification failed:", verifyError);
      return Response.json(
        { error: "SMTP configuration is invalid or server is unreachable" },
        {
          status: 400,
          headers: securityHeaders.getHeaders(),
        },
      );
    }

    // Process recipients and replace placeholders
    const processedRecipients = recipients
      .map((recipient: any) => {
        try {
          // Sanitize input
          const sanitizedFirstName = sanitizers.name(recipient.first_name);
          const baseUrl = process.env.BASE_URL || "http://localhost:3000";
          
          // Generate appropriate URL based on campaign type
          let trackingUrl: string;
          if (campaignType === "quiz_invitation") {
            // For quiz invitations, link directly to the quiz page
            trackingUrl = `${baseUrl}/quiz?ref=${encodeURIComponent(recipient.tracking_token)}`;
          } else {
            // For employee voting campaigns, use the existing vote URL
            trackingUrl = `${baseUrl}/vote/${encodeURIComponent(recipient.tracking_token)}`;
          }

          // Replace placeholders in email body and wrap tracking links with HTML anchor tags
          const processedBody = emailBody
            .replace(/\{\{ime\}\}/g, sanitizedFirstName)
            .replace(
              /\{\{link\}\}/g,
              `<a href="${trackingUrl}" style="color: #0066cc; text-decoration: underline;">klikni ovdje</a>`,
            );

          return {
            ...recipient,
            processedBody,
            trackingUrl,
          };
        } catch (processingError) {
          console.error(
            "Error processing recipient:",
            recipient.email,
            processingError,
          );
          return null;
        }
      })
      .filter(Boolean); // Remove any failed processing attempts

    if (processedRecipients.length === 0) {
      return Response.json(
        { error: "No valid recipients to send to" },
        {
          status: 400,
          headers: securityHeaders.getHeaders(),
        },
      );
    }

    // Send emails in batches to avoid overwhelming the server
    const batchSize = 10; // Send 10 emails at a time
    let successCount = 0;
    let failureCount = 0;
    const errors: string[] = [];

    for (let i = 0; i < processedRecipients.length; i += batchSize) {
      const batch = processedRecipients.slice(i, i + batchSize);

      const emailPromises = batch.map(async (recipient: any) => {
        try {
          const result = await transporter.sendMail({
            from: `"${sanitizers.text(smtpConfig.from_name)}" <${sanitizers.email(smtpConfig.from_email)}>`,
            to: sanitizers.email(recipient.email),
            subject: sanitizers.text(subject),
            text: recipient.processedBody.replace(/<[^>]*>/g, ""), // Plain text version without HTML tags
            html: `<div style="font-family: Arial, sans-serif; line-height: 1.6; max-width: 600px; margin: 0 auto;">
              ${recipient.processedBody.replace(/\n/g, "<br>")}
              <br><br>
              <hr style="border: 1px solid #eee;">
              <p style="color: #666; font-size: 12px;">
                Ako niste sigurni u porijeklo ove poruke, molimo kontaktirajte IT podršku.
              </p>
            </div>`,
          });
          return { success: true, result };
        } catch (emailError) {
          console.error(
            `Failed to send email to ${recipient.email}:`,
            emailError,
          );
          return {
            success: false,
            error: emailError,
            recipient: recipient.email,
          };
        }
      });

      // Wait for the batch to complete
      const batchResults = await Promise.allSettled(emailPromises);

      // Count successes and failures
      batchResults.forEach((result) => {
        if (result.status === "fulfilled") {
          if (result.value.success) {
            successCount++;
          } else {
            failureCount++;
            errors.push(
              `Failed to send to ${result.value.recipient}: ${result.value.error}`,
            );
          }
        } else {
          failureCount++;
          errors.push(`Batch error: ${result.reason}`);
        }
      });

      // Add a small delay between batches to avoid rate limiting
      if (i + batchSize < processedRecipients.length) {
        await new Promise((resolve) => setTimeout(resolve, 1000));
      }
    }

    const duration = Date.now() - startTime;
    console.log(
      `Email campaign completed: ${successCount} sent, ${failureCount} failed, ${duration}ms`,
    );

    // Log successful campaign
    errorHandling.logSecurityEvent("EMAIL_CAMPAIGN_COMPLETED", {
      ip: clientIP,
      totalRecipients: processedRecipients.length,
      successCount,
      failureCount,
      duration,
    });

    return Response.json(
      {
        success: true,
        message: `Email campaign completed: ${successCount} sent successfully, ${failureCount} failed`,
        totalRecipients: processedRecipients.length,
        successCount,
        failureCount,
        errors: failureCount > 0 ? errors.slice(0, 5) : undefined, // Return first 5 errors
        duration: `${duration}ms`,
      },
      {
        headers: securityHeaders.getHeaders(),
      },
    );
  } catch (error) {
    const duration = Date.now() - startTime;
    console.error("Error in email sending API:", {
      error: error,
      message: error instanceof Error ? error.message : "Unknown error",
      stack: error instanceof Error ? error.stack : undefined,
      ip: clientIP,
      duration: `${duration}ms`,
    });

    errorHandling.logSecurityEvent("EMAIL_SENDING_ERROR", {
      ip: clientIP,
      error: error instanceof Error ? error.message : "Unknown error",
      duration,
    });

    return Response.json(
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

// Health check endpoint
export async function GET() {
  return Response.json({
    status: "healthy",
    timestamp: new Date().toISOString(),
    version: "1.0.0",
  });
}
