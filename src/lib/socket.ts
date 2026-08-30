import { io, Socket } from 'socket.io-client';

// Singleton socket connection
let socket: Socket | null = null;

export const initSocket = () => {
  if (!socket) {
    // Assuming the server runs on port 3001 locally, or same port in prod if unified
    const url = process.env.NODE_ENV === 'production' ? window.location.origin : 'http://localhost:3001';
    socket = io(url);
  }
  return socket;
};

export const getSocket = () => {
  if (!socket) {
    throw new Error('Socket not initialized! Call initSocket first.');
  }
  return socket;
};

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};
