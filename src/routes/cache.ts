import { Router, Request, Response } from 'express';
import { userCache } from './users';

const router = Router();

/**
 * DELETE /cache
 * Clear the entire cache
 */
router.delete('/', (req: Request, res: Response) => {
  userCache.clear();
  res.json({
    message: 'Cache cleared successfully',
  });
});

/**
 * GET /cache-status
 * Get cache statistics
 */
router.get('/status', (req: Request, res: Response) => {
  const stats = userCache.getStats();
  res.json({
    cache: {
      size: stats.size,
      hits: stats.hits,
      misses: stats.misses,
      hitRate: stats.hits + stats.misses > 0 
        ? ((stats.hits / (stats.hits + stats.misses)) * 100).toFixed(2) + '%'
        : '0%',
      averageResponseTime: `${stats.averageResponseTime.toFixed(2)}ms`,
    },
  });
});

export { router as cacheRouter };

