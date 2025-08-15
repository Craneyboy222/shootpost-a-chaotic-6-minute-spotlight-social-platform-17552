/* Connection pool configuration */
export const DB_CONNECTION_LIMIT = 100;
export const DB_IDLE_TIMEOUT_MS = 30000;
export const DB_CONNECTION_TIMEOUT_MS = 3000;

export const connectionPoolConfig = {
  connectionLimit: DB_CONNECTION_LIMIT,
  idleTimeoutMillis: DB_IDLE_TIMEOUT_MS,
  connectionTimeoutMillis: DB_CONNECTION_TIMEOUT_MS,
};