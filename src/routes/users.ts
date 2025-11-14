import { Router, Request, Response } from 'express';
import { UserService } from '../services/user-service';
import { LRUCache } from '../utils/lru-cache';
import { User } from '../types';

const router = Router();
const userService = new UserService();
const userCache = new LRUCache<User>(100, 60000); // 60 second TTL

/**
 * GET /users/:id
 * Retrieve user data by ID with caching
 */
router.get('/:id', async (req: Request, res: Response) => {
  const startTime = Date.now();
  const userId = parseInt(req.params.id, 10);

  if (isNaN(userId)) {
    return res.status(400).json({
      error: 'Invalid user ID',
      message: 'User ID must be a valid number',
    });
  }

  // Check cache first
  const cacheKey = `user-${userId}`;
  const cachedUser = userCache.get(cacheKey);

  if (cachedUser) {
    const responseTime = Date.now() - startTime;
    userCache.recordResponseTime(responseTime);
    return res.json(cachedUser);
  }

  // Fetch from database (simulated)
  try {
    const user = await userService.getUserById(userId);

    if (!user) {
      const responseTime = Date.now() - startTime;
      userCache.recordResponseTime(responseTime);
      return res.status(404).json({
        error: 'User not found',
        message: `User with ID ${userId} does not exist`,
      });
    }

    // Cache the user data (only if not already cached)
    if (!userCache.has(cacheKey)) {
      userCache.set(cacheKey, user);
    }

    const responseTime = Date.now() - startTime;
    userCache.recordResponseTime(responseTime);
    res.json(user);
  } catch (error) {
    const responseTime = Date.now() - startTime;
    userCache.recordResponseTime(responseTime);
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to fetch user data',
    });
  }
});

/**
 * POST /users
 * Create a new user
 */
router.post('/', async (req: Request, res: Response) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      error: 'Validation error',
      message: 'Name and email are required',
    });
  }

  try {
    const newUser = await userService.createUser(name, email);
    
    // Cache the new user
    const cacheKey = `user-${newUser.id}`;
    userCache.set(cacheKey, newUser);

    res.status(201).json(newUser);
  } catch (error) {
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to create user',
    });
  }
});

export { router as usersRouter, userCache };

