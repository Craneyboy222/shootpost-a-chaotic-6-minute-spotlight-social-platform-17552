import Redis from 'ioredis';

const redisClient = new Redis();

export const cacheMiddleware = (req, res, next) => {
  const key = `__express__${req.originalUrl}` || req.url;
  redisClient.get(key, (err, reply) => {
    if (reply) {
      res.send(reply);
    } else {
      res.sendResponse = res.send;
      res.send = (body) => {
        redisClient.set(key, body, 'EX', 3600);
        res.sendResponse(body);
      };
      next();
    }
  });
};

export default redisClient;