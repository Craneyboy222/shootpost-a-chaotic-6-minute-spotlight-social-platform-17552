import app from './app';
import { createServer } from 'http';
import { Server } from 'socket.io';
import dotenv from 'dotenv';
dotenv.config();

const PORT = process.env.PORT || 3000;

const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

io.on('connection', (socket) => {
  console.log(`New connection: ${socket.id}`);
  // Real-time logic here
});

httpServer.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});