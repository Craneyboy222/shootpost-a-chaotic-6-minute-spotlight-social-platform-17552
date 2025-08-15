import cors from 'cors';
import { Request, Response } from 'express';

export const corsOptions = {
  origin: function (origin: string | undefined, callback: Function) {
    if (!origin || ['https://alloweddomain.com'].indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true
};

export const corsMiddleware = cors(corsOptions);