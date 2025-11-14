import { User } from '../types';
import { AsyncQueue } from '../utils/async-queue';

/**
 * Mock user database
 */
const mockUsers: Record<number, User> = {
  1: { id: 1, name: 'John Doe', email: 'john@example.com' },
  2: { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
  3: { id: 3, name: 'Alice Johnson', email: 'alice@example.com' },
};

/**
 * User service for database operations
 */
export class UserService {
  private asyncQueue: AsyncQueue<number, User | null>;

  constructor() {
    this.asyncQueue = new AsyncQueue();
  }

  /**
   * Simulate database call with 200ms delay
   */
  private async fetchUserFromDB(id: number): Promise<User | null> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const user = mockUsers[id] || null;
        resolve(user);
      }, 200);
    });
  }

  /**
   * Get user by ID (with async queue for concurrent request handling)
   */
  async getUserById(id: number): Promise<User | null> {
    return this.asyncQueue.enqueue(`user-${id}`, () => this.fetchUserFromDB(id));
  }

  /**
   * Create a new user
   */
  async createUser(name: string, email: string): Promise<User> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newId = Math.max(...Object.keys(mockUsers).map(Number)) + 1;
        const newUser: User = {
          id: newId,
          name,
          email,
        };
        mockUsers[newId] = newUser;
        resolve(newUser);
      }, 200);
    });
  }

  /**
   * Get all users (for testing)
   */
  getAllUsers(): Record<number, User> {
    return { ...mockUsers };
  }
}

