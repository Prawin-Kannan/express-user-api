# Express.js User Data API

A high-performance Express.js API with advanced caching strategies, rate limiting, and asynchronous processing designed to handle high traffic efficiently.

## Features

- ✅ **Advanced In-Memory LRU Cache** with 60-second TTL
- ✅ **Cache Statistics** (hits, misses, size, average response time)
- ✅ **Automatic Stale Entry Cleanup** via background task
- ✅ **Sophisticated Rate Limiting** (10 req/min, burst 5 in 10s)
- ✅ **Asynchronous Processing Queue** for database operations
- ✅ **Concurrent Request Deduplication** - multiple requests for the same user ID share the same database call
- ✅ **TypeScript** for type safety and maintainability
- ✅ **Comprehensive Error Handling**

## API Endpoints

### GET /users/:id
Retrieve user data by ID with intelligent caching.

**Example:**
```bash
curl http://localhost:3000/users/1
```

**Response:**
```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com"
}
```

**Status Codes:**
- `200` - User found (cached or fetched)
- `404` - User not found
- `400` - Invalid user ID
- `429` - Rate limit exceeded

### POST /users
Create a new user.

**Example:**
```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name": "Bob Wilson", "email": "bob@example.com"}'
```

**Response:**
```json
{
  "id": 4,
  "name": "Bob Wilson",
  "email": "bob@example.com"
}
```

### GET /cache/status
Get cache statistics including hits, misses, size, and average response time.

**Example:**
```bash
curl http://localhost:3000/cache/status
```

**Response:**
```json
{
  "cache": {
    "size": 3,
    "hits": 15,
    "misses": 3,
    "hitRate": "83.33%",
    "averageResponseTime": "45.23ms"
  }
}
```

### DELETE /cache
Clear the entire cache.

**Example:**
```bash
curl -X DELETE http://localhost:3000/cache
```

**Response:**
```json
{
  "message": "Cache cleared successfully"
}
```

### GET /health
Health check endpoint.

**Example:**
```bash
curl http://localhost:3000/health
```

## Installation

1. **Clone the repository:**
```bash
git clone <repository-url>
cd "Express Backend"
```

2. **Install dependencies:**
```bash
npm install
```

3. **Build the TypeScript code:**
```bash
npm run build
```

4. **Start the server:**
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

The server will start on `http://localhost:3000` by default.

## Architecture & Implementation Details

### Caching Strategy

The API implements a **Least Recently Used (LRU) cache** with the following features:

1. **TTL-based Expiration**: Each cache entry expires after 60 seconds
2. **LRU Eviction**: When the cache reaches its maximum size (100 entries), the least recently used entry is evicted
3. **Background Cleanup**: A background task runs every 10 seconds to remove expired entries
4. **Cache Statistics**: Tracks hits, misses, current size, and average response times
5. **Concurrent Request Handling**: If multiple requests arrive for the same user ID simultaneously, only one database call is made. Subsequent requests wait for the first to complete and share the result.

**Cache Flow:**
```
Request → Check Cache → [Hit] → Return Cached Data
                ↓ [Miss]
         Check Pending Requests → [Exists] → Wait & Return
                ↓ [New]
         Queue Database Call → Fetch → Cache → Return
```

### Rate Limiting Implementation

The rate limiter implements a **two-tier strategy**:

1. **Burst Limit**: Maximum 5 requests in a 10-second window
2. **Minute Limit**: Maximum 10 requests per 60-second window

Both limits are enforced independently. If either limit is exceeded, a `429 Too Many Requests` response is returned with a `resetTime` indicating when the limit will reset.

**Rate Limit Flow:**
```
Request → Check Burst Limit → [Exceeded] → 429 Response
                ↓ [OK]
         Check Minute Limit → [Exceeded] → 429 Response
                ↓ [OK]
         Increment Counters → Allow Request
```

### Asynchronous Processing

The API uses a custom **async queue** to manage database operations:

1. **Request Deduplication**: Multiple concurrent requests for the same user ID are deduplicated - only one database call is made
2. **Non-blocking**: Database operations are queued and processed asynchronously, preventing the API from blocking
3. **Promise-based**: Uses Promises to handle async operations cleanly

**Queue Flow:**
```
Request → Check Pending Promises → [Exists] → Return Existing Promise
                ↓ [New]
         Create Promise → Add to Queue → Process → Resolve
```

## Testing

### Using cURL

1. **Test cache hit (first request):**
```bash
curl http://localhost:3000/users/1
```
Expected: ~200ms response time (database simulation)

2. **Test cache hit (second request):**
```bash
curl http://localhost:3000/users/1
```
Expected: <10ms response time (from cache)

3. **Test 404 response:**
```bash
curl http://localhost:3000/users/999
```

4. **Test rate limiting:**
```bash
# Send 6 rapid requests (should fail on 6th due to burst limit)
for i in {1..6}; do curl http://localhost:3000/users/1; done
```

5. **Check cache status:**
```bash
curl http://localhost:3000/cache/status
```

### Using Postman

1. Import the following collection or create requests manually:

**GET User by ID:**
- Method: GET
- URL: `http://localhost:3000/users/1`

**POST Create User:**
- Method: POST
- URL: `http://localhost:3000/users`
- Headers: `Content-Type: application/json`
- Body (raw JSON):
```json
{
  "name": "Test User",
  "email": "test@example.com"
}
```

**GET Cache Status:**
- Method: GET
- URL: `http://localhost:3000/cache/status`

**DELETE Cache:**
- Method: DELETE
- URL: `http://localhost:3000/cache`

2. **Test Concurrent Requests:**
   - Use Postman's "Runner" feature to send multiple requests simultaneously
   - Observe that concurrent requests for the same user ID share the same database call

3. **Test Rate Limiting:**
   - Use Postman's "Collection Runner" to send 11 requests rapidly
   - The 11th request should return a 429 status code

## Performance Observations

### First Request (Cache Miss)
- Response Time: ~200ms (simulated database delay)
- Cache Status: Miss

### Subsequent Requests (Cache Hit)
- Response Time: <10ms (served from cache)
- Cache Status: Hit

### Concurrent Requests
- Multiple simultaneous requests for the same user ID result in only one database call
- All requests receive the same response
- Subsequent requests for the same ID are served from cache

## Project Structure

```
Express Backend/
├── src/
│   ├── index.ts                 # Main server file
│   ├── types/
│   │   └── index.ts            # TypeScript type definitions
│   ├── utils/
│   │   ├── lru-cache.ts        # LRU cache implementation
│   │   ├── rate-limiter.ts     # Rate limiting logic
│   │   └── async-queue.ts     # Async processing queue
│   ├── services/
│   │   └── user-service.ts     # User data service
│   ├── middleware/
│   │   └── rate-limit-middleware.ts  # Rate limit middleware
│   └── routes/
│       ├── users.ts            # User endpoints
│       └── cache.ts            # Cache management endpoints
├── dist/                       # Compiled JavaScript (generated)
├── package.json
├── tsconfig.json
└── README.md
```

## Environment Variables

- `PORT` - Server port (default: 3000)

## Error Handling

The API provides meaningful error messages for all error scenarios:

- **400 Bad Request**: Invalid input (e.g., non-numeric user ID, missing required fields)
- **404 Not Found**: Requested resource doesn't exist
- **429 Too Many Requests**: Rate limit exceeded
- **500 Internal Server Error**: Unexpected server errors

## Monitoring & Logging

The API includes basic request logging that outputs:
- HTTP method and path
- Response status code
- Response time in milliseconds

Example log output:
```
GET /users/1 - 200 - 45ms
GET /users/2 - 200 - 3ms
GET /users/999 - 404 - 2ms
```

## Future Enhancements

Potential improvements for production use:

1. **Persistent Cache**: Use Redis or Memcached for distributed caching
2. **Database Integration**: Replace mock data with actual database (PostgreSQL, MongoDB, etc.)
3. **Authentication**: Add JWT-based authentication
4. **Advanced Monitoring**: Integrate Prometheus for metrics collection
5. **Request Validation**: Use libraries like Joi or Zod for input validation
6. **Logging**: Integrate structured logging (Winston, Pino)
7. **Testing**: Add unit and integration tests (Jest, Supertest)

## License

ISC

## Author

Express.js User Data API - Expert-Level Assignment

