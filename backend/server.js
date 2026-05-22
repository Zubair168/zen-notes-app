require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { connectDB, dbStatus } = require('./config/db');
const noteRoutes = require('./routes/noteRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB Atlas (with built-in JSON DB fallback)
connectDB();

// Middlewares
app.use(cors({
  origin: ['http://localhost:3000', 'http://127.0.0.1:3000'],
  credentials: true
}));
app.use(express.json());

// Main note API routes
app.use('/api/notes', noteRoutes);

// Health check and status endpoint
app.get('/api/status', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Zen Notes Server is calm, peaceful, and fully operational.',
    environment: process.env.NODE_ENV || 'development',
    database: {
      connected: dbStatus.connected,
      usingFallback: dbStatus.usingFallback,
      uri: dbStatus.connectionURI
    }
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled Server Error:', err.stack);
  res.status(500).json({
    success: false,
    error: 'An unexpected server error occurred',
    message: err.message
  });
});

// Handle wildcard routing for 404s
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    error: 'API Endpoint not found'
  });
});

// Spin up Express listener
app.listen(PORT, () => {
  console.log(`=========================================`);
  console.log(`🧘 Zen Notes server running on port: ${PORT}`);
  console.log(`🔌 Health status check: http://localhost:${PORT}/api/status`);
  console.log(`=========================================`);
});
