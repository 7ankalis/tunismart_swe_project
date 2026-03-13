const express = require('express');
const cors = require('cors');
const http = require('http');
const socketIo = require('socket.io');
require('dotenv').config();
const jwt = require('jsonwebtoken');

const { connectMongoDB, createMySQLPool } = require('./config/db');
const { initializeDepartmentsTable } = require('./models/Department');
const { initializeUsersTable } = require('./models/User');
const incidentRoutes = require('./routes/incidents');
const authRoutes = require('./routes/auth');
const adminRoutes = require('./routes/admin');
const { setIO } = require('./io');

// Initialize Express app
const app = express();
const server = http.createServer(app);

// Socket.IO configuration
const io = socketIo(server, {
  cors: {
    origin: 'http://localhost:3000', // React app
    methods: ['GET', 'POST'],
  },
});

// Socket auth (token sent via socket.io "auth")
io.use((socket, next) => {
  try {
    const token = socket.handshake?.auth?.token;
    if (!token) return next(new Error('Missing token'));
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    socket.user = payload; // { id, email, role }
    return next();
  } catch (err) {
    return next(new Error('Invalid token'));
  }
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Socket.IO connection handler
io.on('connection', (socket) => {
  console.log(`New client connected: ${socket.id}`);
  if (socket.user?.id) {
    socket.join(`user:${socket.user.id}`);
  }
  if (socket.user?.role === 'admin') {
    socket.join('role:admin');
  }

  socket.on('disconnect', () => {
    console.log(`Client disconnected: ${socket.id}`);
  });

  // Handle custom events from clients if needed
  socket.on('request_incidents', async () => {
    // Clients can request incident list
    console.log('Client requested incidents');
  });
});

// Store io instance for controllers (avoid circular deps)
setIO(io);

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/incidents', incidentRoutes);

// Health check route
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'TuniSmart Backend is running' });
});

// Root route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to TuniSmart API' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
  });
});

// Start server
const startServer = async () => {
  try {
    if (!process.env.JWT_SECRET) {
      throw new Error('Missing JWT_SECRET in environment');
    }

    // Connect to MongoDB
    await connectMongoDB();

    // Create MySQL pool and initialize tables
    const mysqlPool = await createMySQLPool();
    await initializeDepartmentsTable(mysqlPool);
    await initializeUsersTable(mysqlPool);
    app.locals.mysqlPool = mysqlPool;

    // Start listening
    const PORT = process.env.PORT || 5001;
    server.listen(PORT, () => {
      console.log(`TuniSmart Backend running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

module.exports = { app, server, io, startServer };

// Start the server if this file is run directly
if (require.main === module) {
  startServer();
}
