/*


// 1) Basic request logging

// 2) Body parsers


// 3) CORS


// 4) DB connection


// 5) Health check (explicit, simple)


// 6) API

// 7) Global error handler


// 8) Start server


*/

import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import connectDB from './config/db.js';
import routes from './routes/index.js';
import errorHandler from './middleware/errorHandler.js';

dotenv.config();
console.log('JWT_SECRET loaded:', !!process.env.JWT_SECRET ? 'YES' : 'NO');

const PORT = process.env.PORT || 8000;
const app = express();

// DB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api', routes);

// Error handlers
app.use(errorHandler);

const server = app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

// Handle graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully');
  server.close(() => {
    mongoose.connection.close(false, () => {
      process.exit(0);
    });
  });
});

// Handle port already in use
server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.log(`Port ${PORT} is already in use, try: netstat -ano | findstr :${PORT}`);
    process.exit(1);
  }
});
