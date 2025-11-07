// Request Throttler for Jikan API Rate Limiting
// Rate Limits: 3 requests/second, 60 requests/minute

interface QueuedRequest {
  id: string;
  fn: () => Promise<any>;
  resolve: (value: any) => void;
  reject: (error: any) => void;
  retries: number;
  maxRetries: number;
}

class RequestThrottler {
  private queue: QueuedRequest[] = [];
  private processing = false;
  private lastRequestTime = 0;
  private readonly minDelay = 400; // 400ms between requests (slightly more than 333ms for 3/sec)
  private requestCount = 0;
  private minuteStartTime = Date.now();

  private async processQueue() {
    if (this.processing || this.queue.length === 0) {
      return;
    }

    this.processing = true;

    while (this.queue.length > 0) {
      // Reset minute counter if a minute has passed
      const now = Date.now();
      if (now - this.minuteStartTime >= 60000) {
        this.requestCount = 0;
        this.minuteStartTime = now;
      }

      // Check if we've exceeded 60 requests per minute
      if (this.requestCount >= 60) {
        const waitTime = 60000 - (now - this.minuteStartTime);
        console.log(`Rate limit: Waiting ${Math.ceil(waitTime / 1000)}s for minute reset`);
        await this.delay(waitTime);
        this.requestCount = 0;
        this.minuteStartTime = Date.now();
      }

      const request = this.queue.shift();
      if (!request) break;

      // Ensure minimum delay between requests
      const timeSinceLastRequest = now - this.lastRequestTime;
      if (timeSinceLastRequest < this.minDelay) {
        await this.delay(this.minDelay - timeSinceLastRequest);
      }

      try {
        this.lastRequestTime = Date.now();
        this.requestCount++;
        
        const result = await request.fn();
        request.resolve(result);
      } catch (error: any) {
        // Handle 429 errors with retry
        const isRateLimitError = 
          error.message?.includes('429') || 
          error.message?.includes('Rate limit') ||
          error.message?.includes('rate limit');
          
        if (isRateLimitError) {
          if (request.retries < request.maxRetries) {
            request.retries++;
            // Exponential backoff for around 2s, 4s, 8s
            const backoffDelay = Math.min(2000 * Math.pow(2, request.retries - 1), 10000);
            console.log(`Rate limited. Retrying in ${backoffDelay}ms (attempt ${request.retries}/${request.maxRetries})`);
            
            // Re-queue the request
            this.queue.unshift(request);

            // Wait before processing again
            setTimeout(() => {
              this.processing = false;
              this.processQueue();
            }, backoffDelay);
            return; // Exit early, will resume after backoff
          } else {
            request.reject(new Error('Rate limit exceeded. Please try again later.'));
          }
        } else {
          request.reject(error);
        }
      }
    }

    this.processing = false;
  }

  private delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  async throttle<T>(fn: () => Promise<T>, maxRetries: number = 3): Promise<T> {
    return new Promise((resolve, reject) => {
      const request: QueuedRequest = {
        id: `${Date.now()}-${Math.random()}`,
        fn,
        resolve,
        reject,
        retries: 0,
        maxRetries,
      };

      this.queue.push(request);
      this.processQueue();
    });
  }
}

export const requestThrottler = new RequestThrottler();