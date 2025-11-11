const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Import routes
const authRoutes = require('./routes/authRoutes');
const sleepRoutes = require('./routes/sleepRoutes');
const statsRoutes = require('./routes/statsRoutes');
const badgeRoutes = require('./routes/badgeRoutes');

// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/sleep', sleepRoutes);
app.use('/api/stats', statsRoutes);
app.use('/api/badges', badgeRoutes);

// Welcome route
app.get('/', (req, res) => {
  res.json({ 
    message: '😴 Welcome to the National Sleep Tracker API!', 
    status: 'Running smoothly (unlike your sleep schedule)' 
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    message: 'Something went wrong! (Probably because you didn\'t sleep enough)',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`😴 National Sleep Tracker is ready to judge your sleep habits!`);
});
