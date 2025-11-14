import { RateLimitInfo } from '../types';

/**
 * Rate limiter with burst capacity support
 * Allows 10 requests per minute with burst of 5 requests in 10 seconds
 */
export class RateLimiter {
  private requests: Map<string, RateLimitInfo>;
  private readonly maxRequestsPerMinute = 10;
  private readonly maxBurstRequests = 5;
  private readonly burstWindow = 10000; // 10 seconds
  private readonly minuteWindow = 60000; // 60 seconds

  constructor() {
    this.requests = new Map();
    // Clean up old entries periodically
    setInterval(() => this.cleanup(), 60000);
  }

  /**
   * Check if request is allowed
   */
  isAllowed(identifier: string): { allowed: boolean; resetTime?: number } {
    const now = Date.now();
    let info = this.requests.get(identifier);

    if (!info) {
      info = {
        count: 0,
        resetTime: now + this.minuteWindow,
        burstCount: 0,
        burstResetTime: now + this.burstWindow,
      };
      this.requests.set(identifier, info);
    }

    // Reset burst window if expired
    if (now > info.burstResetTime) {
      info.burstCount = 0;
      info.burstResetTime = now + this.burstWindow;
    }

    // Reset minute window if expired
    if (now > info.resetTime) {
      info.count = 0;
      info.resetTime = now + this.minuteWindow;
    }

    // Check burst limit first (stricter)
    if (info.burstCount >= this.maxBurstRequests) {
      return {
        allowed: false,
        resetTime: info.burstResetTime,
      };
    }

    // Check minute limit
    if (info.count >= this.maxRequestsPerMinute) {
      return {
        allowed: false,
        resetTime: info.resetTime,
      };
    }

    // Allow request and increment counters
    info.count++;
    info.burstCount++;

    return { allowed: true };
  }

  /**
   * Clean up old entries
   */
  private cleanup(): void {
    const now = Date.now();
    const keysToDelete: string[] = [];

    for (const [key, info] of this.requests.entries()) {
      if (now > info.resetTime && now > info.burstResetTime) {
        keysToDelete.push(key);
      }
    }

    keysToDelete.forEach(key => this.requests.delete(key));
  }
}

