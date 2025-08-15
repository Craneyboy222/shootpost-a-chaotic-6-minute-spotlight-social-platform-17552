/* Configuration */
export const config = {
  apiUrl: process.env.API_URL || 'https://api.example.com',
  jwtSecret: process.env.JWT_SECRET || 'supersecretkey',
  databaseUrl: process.env.DATABASE_URL || 'mongodb://localhost:27017/myapp',
  awsConfig: {
    region: process.env.AWS_REGION || 'us-east-1',
    accessKeyId: process.env.AWS_ACCESS_KEY_ID || '',
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || '',
  },
  websocketUrl: process.env.WEBSOCKET_URL || 'wss://ws.example.com',
  logLevel: process.env.LOG_LEVEL || 'info',
};