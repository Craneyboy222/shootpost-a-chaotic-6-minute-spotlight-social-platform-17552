import NodeCache from 'node-cache';

const cache = new NodeCache({ stdTTL: 600, checkperiod: 120 });

export const setCache = (key: string, value: any) => {
  try {
    cache.set(key, value);
  } catch (error) {
    console.error('Cache set error:', error);
  }
};

export const getCache = (key: string) => {
  try {
    return cache.get(key);
  } catch (error) {
    console.error('Cache get error:', error);
    return null;
  }
};

export const deleteCache = (key: string) => {
  try {
    cache.del(key);
  } catch (error) {
    console.error('Cache delete error:', error);
  }
};