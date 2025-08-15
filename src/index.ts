import express from 'express';
import { createServer } from 'http';
import { Server } from 'ws';
import app from './app';

const port = process.env.PORT || 3000;
const server = createServer(app);
const wss = new Server({ server });

wss.on('connection', (ws) => {
  console.log('Client connected');
  ws.on('message', (message) => {
    console.log(`Received message: ${message}`);
  });
});

server.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
