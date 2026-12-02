require('dotenv').config();
const express = require('express');
const cors = require('cors');
const prisma = require('./config/prisma');
const submissionRoutes = require('./routes/submissionRoutes');
const { getStats } = require('./controllers/submissionController');
const requireAdmin = require('./middleware/requireAdmin');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 5000;
const allowedClientOrigins = [process.env.CLIENT_URL || 'http://localhost:5173'];

if (process.env.NODE_ENV !== 'production') {
  allowedClientOrigins.push('http://127.0.0.1:5173');
}

app.use(
  cors({
    origin: allowedClientOrigins,
  })
);
app.use(express.json());

// Health check endpoint
app.get('/api/health', async (req, res, next) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return res.status(200).json({ status: 'ok', database: 'connected' });
  } catch (error) {
    return next(error);
  }
});

// Submission & protected stats routes
app.use('/api/submissions', submissionRoutes);
app.get('/api/stats', requireAdmin, getStats);

// 404 fallback for unknown API routes
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found.' });
});

// Global error handler
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Who's Lurking? API server running on http://localhost:${PORT}`);
});
