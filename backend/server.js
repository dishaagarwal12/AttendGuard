const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/subjects', require('./routes/subjects'));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'AttendGuard API is running' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log('💾 Storage: JSON file DB (no MongoDB required)');
  console.log(`📄 DB file: ${process.env.DB_FILE || 'backend/data/db.json'}`);
});

module.exports = app;

