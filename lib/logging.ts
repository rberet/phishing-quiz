// Comprehensive logging utility for the phishing awareness application

export enum LogLevel {
  DEBUG = 0,
  INFO = 1,
  WARN = 2,
  ERROR = 3,
  CRITICAL = 4,
}

export interface LogEntry {
  id: string;
  timestamp: string;
  level: LogLevel;
  message: string;
  context?: Record<string, any>;
  userId?: string;
  sessionId?: string;
  ip?: string;
  userAgent?: string;
  url?: string;
  component?: string;
  action?: string;
  duration?: number;
  error?: {
    name: string;
    message: string;
    stack?: string;
  };
}

class Logger {
  private static instance: Logger;
  private logs: LogEntry[] = [];
  private maxLogs = 1000; // Keep only last 1000 logs in memory
  private logLevel: LogLevel =
    process.env.NODE_ENV === "production" ? LogLevel.INFO : LogLevel.DEBUG;

  private constructor() {
    // Set up global error handlers
    if (typeof window !== "undefined") {
      window.addEventListener("error", this.handleGlobalError.bind(this));
      window.addEventListener(
        "unhandledrejection",
        this.handleUnhandledRejection.bind(this),
      );
    }
  }

  public static getInstance(): Logger {
    if (!Logger.instance) {
      Logger.instance = new Logger();
    }
    return Logger.instance;
  }

  private createLogEntry(
    level: LogLevel,
    message: string,
    context?: Record<string, any>,
  ): LogEntry {
    return {
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
      level,
      message,
      context,
      userId: this.getCurrentUserId(),
      sessionId: this.getSessionId(),
      ip: this.getClientIP(),
      userAgent: this.getUserAgent(),
      url: this.getCurrentURL(),
    };
  }

  private getCurrentUserId(): string | undefined {
    // In a real app, get this from authentication context
    if (typeof window !== "undefined") {
      return localStorage.getItem("userId") || undefined;
    }
    return undefined;
  }

  private getSessionId(): string | undefined {
    if (typeof window !== "undefined") {
      let sessionId = sessionStorage.getItem("sessionId");
      if (!sessionId) {
        sessionId = crypto.randomUUID();
        sessionStorage.setItem("sessionId", sessionId);
      }
      return sessionId;
    }
    return undefined;
  }

  private getClientIP(): string | undefined {
    // This would typically come from server-side request
    return undefined;
  }

  private getUserAgent(): string | undefined {
    if (typeof window !== "undefined") {
      return navigator.userAgent;
    }
    return undefined;
  }

  private getCurrentURL(): string | undefined {
    if (typeof window !== "undefined") {
      return window.location.href;
    }
    return undefined;
  }

  private handleGlobalError = (event: ErrorEvent) => {
    this.error("Global JavaScript Error", {
      message: event.message,
      filename: event.filename,
      lineno: event.lineno,
      colno: event.colno,
      stack: event.error?.stack,
    });
  };

  private handleUnhandledRejection = (event: PromiseRejectionEvent) => {
    this.error("Unhandled Promise Rejection", {
      reason: event.reason,
      stack: event.reason?.stack,
    });
  };

  private addLog(entry: LogEntry): void {
    this.logs.push(entry);

    // Keep only the most recent logs
    if (this.logs.length > this.maxLogs) {
      this.logs = this.logs.slice(-this.maxLogs);
    }

    // Log to console based on level
    const levelName = LogLevel[entry.level];
    const logMessage = `[${entry.timestamp}] ${levelName}: ${entry.message}`;

    switch (entry.level) {
      case LogLevel.DEBUG:
        console.debug(logMessage, entry.context);
        break;
      case LogLevel.INFO:
        console.info(logMessage, entry.context);
        break;
      case LogLevel.WARN:
        console.warn(logMessage, entry.context);
        break;
      case LogLevel.ERROR:
      case LogLevel.CRITICAL:
        console.error(logMessage, entry.context);
        break;
    }

    // Send critical errors to external service
    if (
      entry.level >= LogLevel.ERROR &&
      process.env.NODE_ENV === "production"
    ) {
      this.sendToExternalService(entry);
    }
  }

  private async sendToExternalService(entry: LogEntry): Promise<void> {
    try {
      await fetch("/api/errors", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          error: {
            message: entry.message,
            name: LogLevel[entry.level],
            stack: entry.error?.stack,
          },
          context: entry.context,
          userAgent: entry.userAgent,
          url: entry.url,
          type: "application",
        }),
      });
    } catch (error) {
      console.error("Failed to send log to external service:", error);
    }
  }

  // Public logging methods
  public debug(message: string, context?: Record<string, any>): void {
    if (this.logLevel <= LogLevel.DEBUG) {
      const entry = this.createLogEntry(LogLevel.DEBUG, message, context);
      this.addLog(entry);
    }
  }

  public info(message: string, context?: Record<string, any>): void {
    if (this.logLevel <= LogLevel.INFO) {
      const entry = this.createLogEntry(LogLevel.INFO, message, context);
      this.addLog(entry);
    }
  }

  public warn(message: string, context?: Record<string, any>): void {
    if (this.logLevel <= LogLevel.WARN) {
      const entry = this.createLogEntry(LogLevel.WARN, message, context);
      this.addLog(entry);
    }
  }

  public error(message: string, context?: Record<string, any>): void {
    if (this.logLevel <= LogLevel.ERROR) {
      const entry = this.createLogEntry(LogLevel.ERROR, message, context);
      this.addLog(entry);
    }
  }

  public critical(message: string, context?: Record<string, any>): void {
    if (this.logLevel <= LogLevel.CRITICAL) {
      const entry = this.createLogEntry(LogLevel.CRITICAL, message, context);
      this.addLog(entry);
    }
  }

  // Specialized logging methods
  public userAction(action: string, context?: Record<string, any>): void {
    this.info(`User action: ${action}`, {
      ...context,
      category: "user_action",
      action,
    });
  }

  public apiCall(
    method: string,
    url: string,
    duration?: number,
    context?: Record<string, any>,
  ): void {
    this.info(`API call: ${method} ${url}`, {
      ...context,
      category: "api_call",
      method,
      url,
      duration,
    });
  }

  public securityEvent(event: string, context?: Record<string, any>): void {
    this.warn(`Security event: ${event}`, {
      ...context,
      category: "security",
      event,
    });
  }

  public performanceMetric(
    metric: string,
    value: number,
    context?: Record<string, any>,
  ): void {
    this.info(`Performance: ${metric} = ${value}ms`, {
      ...context,
      category: "performance",
      metric,
      value,
    });
  }

  // Utility methods
  public startTimer(label: string): () => void {
    const startTime = performance.now();
    return () => {
      const duration = performance.now() - startTime;
      this.performanceMetric(label, duration);
    };
  }

  public getLogs(level?: LogLevel, limit?: number): LogEntry[] {
    let filteredLogs = this.logs;

    if (level !== undefined) {
      filteredLogs = filteredLogs.filter((log) => log.level >= level);
    }

    if (limit) {
      filteredLogs = filteredLogs.slice(-limit);
    }

    return filteredLogs;
  }

  public clearLogs(): void {
    this.logs = [];
  }

  public exportLogs(): string {
    return JSON.stringify(this.logs, null, 2);
  }

  public setLogLevel(level: LogLevel): void {
    this.logLevel = level;
  }
}

// Create singleton instance
export const logger = Logger.getInstance();

// Convenience exports
export const debug = (message: string, context?: Record<string, any>) =>
  logger.debug(message, context);
export const info = (message: string, context?: Record<string, any>) =>
  logger.info(message, context);
export const warn = (message: string, context?: Record<string, any>) =>
  logger.warn(message, context);
export const error = (message: string, context?: Record<string, any>) =>
  logger.error(message, context);
export const critical = (message: string, context?: Record<string, any>) =>
  logger.critical(message, context);

// Specialized exports
export const logUserAction = (action: string, context?: Record<string, any>) =>
  logger.userAction(action, context);
export const logApiCall = (
  method: string,
  url: string,
  duration?: number,
  context?: Record<string, any>,
) => logger.apiCall(method, url, duration, context);
export const logSecurityEvent = (
  event: string,
  context?: Record<string, any>,
) => logger.securityEvent(event, context);
export const logPerformanceMetric = (
  metric: string,
  value: number,
  context?: Record<string, any>,
) => logger.performanceMetric(metric, value, context);

export default logger;
