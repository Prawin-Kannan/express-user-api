/**
 * Simple async queue for managing database operations
 */
export class AsyncQueue<T, R> {
  private queue: Array<{
    task: () => Promise<R>;
    resolve: (value: R) => void;
    reject: (error: Error) => void;
  }>;
  private processing: boolean;
  private pendingPromises: Map<string, Promise<R>>;

  constructor() {
    this.queue = [];
    this.processing = false;
    this.pendingPromises = new Map();
  }

  /**
   * Add task to queue
   */
  async enqueue(key: string, task: () => Promise<R>): Promise<R> {
    // If there's already a pending promise for this key, return it
    const existingPromise = this.pendingPromises.get(key);
    if (existingPromise) {
      return existingPromise;
    }

    // Create new promise
    const promise = new Promise<R>((resolve, reject) => {
      this.queue.push({ task, resolve, reject });
    });

    // Store promise for deduplication
    this.pendingPromises.set(key, promise);

    // Start processing if not already processing
    if (!this.processing) {
      this.processQueue();
    }

    // Remove from pending promises when done
    promise.finally(() => {
      this.pendingPromises.delete(key);
    });

    return promise;
  }

  /**
   * Process queue
   */
  private async processQueue(): Promise<void> {
    if (this.processing || this.queue.length === 0) {
      return;
    }

    this.processing = true;

    while (this.queue.length > 0) {
      const item = this.queue.shift();
      if (!item) break;

      try {
        const result = await item.task();
        item.resolve(result);
      } catch (error) {
        item.reject(error as Error);
      }
    }

    this.processing = false;

    // Process remaining items if any were added during processing
    if (this.queue.length > 0) {
      setImmediate(() => this.processQueue());
    }
  }

  /**
   * Get queue size
   */
  getSize(): number {
    return this.queue.length;
  }
}

