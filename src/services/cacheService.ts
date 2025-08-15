import Redis from 'ioredis';

/**
 * Cache service to manage Redis caching.
 */
export class CacheService {
  private static redis = new Redis();

  /**
   * Set a value in the cache.
   * @param key Cache key
   * @param value Cache value
   * @param ttl Time to live in seconds
   */
  public static async set(key: string, value: string, ttl: number) {
    try {
      await this.redis.set(key, value, 'EX', ttl);
    } catch (error) {
      console.error('Error in CacheService.set:', error);
    }
  }

  /**
   * Get a value from the cache.
   * @param key Cache key
   */
  public static async get(key: string): Promise<string | null> {
    try {
      return await this.redis.get(key);
    } catch (error) {
      console.error('Error in CacheService.get:', error);
      return null;
    }
  }
}