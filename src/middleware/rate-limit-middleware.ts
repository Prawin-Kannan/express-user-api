import { Request, Response, NextFunction } from 'express';
import { RateLimiter } from '../utils/rate-limiter';

const rateLimiter = new RateLimiter();

/**
 * Rate limiting middleware
 */
export function rateLimitMiddleware(req: Request, res: Response, next: NextFunction): void {
  // Use IP address as identifier (in production, consider using user ID if authenticated)
  const identifier = req.ip || req.socket.remoteAddress || 'unknown';

  const result = rateLimiter.isAllowed(identifier);

  if (!result.allowed) {
    const resetTime = result.resetTime ? new Date(result.resetTime).toISOString() : 'unknown';
    res.status(429).json({
      error: 'Rate limit exceeded',
      message: 'Too many requests. Please try again later.',
      resetTime,
    });
    return;
  }

  // Add rate limit headers
  if (result.resetTime) {
    res.setHeader('X-RateLimit-Reset', result.resetTime.toString());
  }

  next();
}

