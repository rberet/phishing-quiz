// Server-side security utilities (Redis rate limiting)
// This file should only be imported in API routes and server-side code

import Redis from "ioredis";

// Redis client for rate limiting (with fallback to in-memory)
let redisClient: Redis | null = null;
try {
  if (process.env.REDIS_URL) {
    redisClient = new Redis(process.env.REDIS_URL, {
      maxRetriesPerRequest: 3,
      lazyConnect: true,
    });
  }
} catch (error) {
  console.warn('Redis connection failed, falling back to in-memory rate limiting:', error);
}

// Fallback in-memory rate limiting store
const rateLimitStore = new Map<
  string,
  { count: number; resetTime: number; attempts: number[] }
>();

// Server-side rate limiting utilities
export const serverRateLimiting = {
  // Check if request is within rate limit (Redis-backed with fallback)
  checkLimit: async (
    key: string,
    limit: number = 10,
    windowMs: number = 60000,
  ): Promise<{ allowed: boolean; remaining: number; resetTime: number }> => {
    const now = Date.now();
    
    // Try Redis first if available
    if (redisClient) {
      try {
        const redisKey = `rate_limit:${key}`;
        const current = await redisClient.get(redisKey);
        
        if (!current) {
          // First request in window
          const resetTime = now + windowMs;
          await redisClient.setex(redisKey, Math.ceil(windowMs / 1000), '1');
          return {
            allowed: true,
            remaining: limit - 1,
            resetTime,
          };
        }
        
        const count = parseInt(current, 10);
        if (count >= limit) {
          const ttl = await redisClient.ttl(redisKey);
          return {
            allowed: false,
            remaining: 0,
            resetTime: now + (ttl * 1000),
          };
        }
        
        // Increment counter
        await redisClient.incr(redisKey);
        const ttl = await redisClient.ttl(redisKey);
        return {
          allowed: true,
          remaining: limit - (count + 1),
          resetTime: now + (ttl * 1000),
        };
        
      } catch (error) {
        console.warn('Redis rate limiting failed, falling back to in-memory:', error);
      }
    }
    
    // Fallback to in-memory rate limiting
    const record = rateLimitStore.get(key);

    // If no record exists or window has expired, create new record
    if (!record || now > record.resetTime) {
      const newRecord = {
        count: 1,
        resetTime: now + windowMs,
        attempts: [now],
      };
      rateLimitStore.set(key, newRecord);

      return {
        allowed: true,
        remaining: limit - 1,
        resetTime: newRecord.resetTime,
      };
    }

    // Check if limit exceeded
    if (record.count >= limit) {
      return {
        allowed: false,
        remaining: 0,
        resetTime: record.resetTime,
      };
    }

    // Increment counter and add attempt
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
