import express, { Request, Response } from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import { rateLimitMiddleware } from './middleware/rate-limit-middleware';
import { usersRouter } from './routes/users';
import { cacheRouter } from './routes/cache';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Request logging middleware (optional, for monitoring)
app.use((req: Request, res: Response, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`${req.method} ${req.path} - ${res.statusCode} - ${duration}ms`);
  });
  next();
});

// Apply rate limiting to all routes
app.use(rateLimitMiddleware);

// Routes
app.use('/users', usersRouter);
app.use('/cache', cacheRouter);

// Health check endpoint
app.get('/health', (req: Request, res: Response) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
  });
});

// Root endpoint
app.get('/', (req: Request, res: Response) => {
  res.json({
    message: 'User Data API',
    version: '1.0.0',
    endpoints: {
      'GET /users/:id': 'Get user by ID',
      'POST /users': 'Create a new user',
      'GET /cache/status': 'Get cache statistics',
      'DELETE /cache': 'Clear the cache',
      'GET /health': 'Health check',
    },
  });
});

// Error handling middleware
app.use((err: Error, req: Request, res: Response, next: express.NextFunction) => {
  console.error('Error:', err);
  res.status(500).json({
    error: 'Internal server error',
    message: err.message || 'An unexpected error occurred',
  });
});

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({
    error: 'Not found',
    message: `Route ${req.method} ${req.path} not found`,
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`API available at http://localhost:${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/health`);
});

export default app;

