import { Inject, Injectable } from '@nestjs/common';
import { Redis } from 'ioredis';

@Injectable()
export class RedisHealthIndicator {
  constructor(@Inject('REDIS_CLIENT') private readonly redis: Redis) {}

  async pingCheck(key: string): Promise<{
    [key: string]: {
      status: 'up' | 'down';
      message: string;
      error?: any;
    };
  }> {
    try {
      const result = await this.redis.ping();
      return {
        [key]: {
          status: result === 'PONG' ? 'up' : 'down',
          message: `Redis responded with: ${result}`,
        },
      };
    } catch (error) {
      return {
        [key]: {
          status: 'down',
          message: 'Redis ping failed',
          error: error?.message ?? error,
        },
      };
    }
  }
}
