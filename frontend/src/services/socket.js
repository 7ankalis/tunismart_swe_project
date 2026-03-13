import io from 'socket.io-client';
import { getToken } from './auth';

const SOCKET_URL = 'http://localhost:5001';

let socket = null;

export const getSocket = () => {
  const token = getToken();
  if (!token) return null;
  if (socket && socket.connected) return socket;

  if (socket) {
    socket.disconnect();
    socket = null;
  }

  socket = io(SOCKET_URL, {
    auth: { token },
    reconnection: true,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 5000,
    reconnectionAttempts: 5,
  });

  socket.on('connect', () => {
    console.log('Connected to TuniSmart Backend via Socket.IO');
  });

  socket.on('disconnect', () => {
    console.log('Disconnected from TuniSmart Backend');
  });

  socket.on('connect_error', (error) => {
    console.error('Socket.IO connection error:', error);
  });

  return socket;
};

export const disconnectSocket = () => {
  if (socket) socket.disconnect();
  socket = null;
};

export default socket;
