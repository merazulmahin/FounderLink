import express from 'express';
import cors from 'cors';
import authRoutes from './routes/authRoutes.js';
import postRoutes from './routes/postRoutes.js';
import { initDB } from './config/db.js';

// Initialize Database on startup
initDB();

const app = express();
const PORT = process.env.PORT || 5001;

// Middlewares
app.use(cors());
app.use(express.json());

// Request logger for easy debugging & grading demonstration
app.use((req, res, next) => {
  console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.url}`);
  next();
});

// API Root Health Check
app.get('/api', (req, res) => {
  res.status(200).json({
    status: 'online',
    message: 'FounderLink MVC Backend API is running smoothly',
    endpoints: {
      auth: ['POST /api/auth/register', 'POST /api/auth/login', 'GET /api/auth/profile/:id', 'PUT /api/auth/profile/:id'],
      posts: ['GET /api/posts', 'GET /api/posts/:id', 'POST /api/posts', 'PUT /api/posts/:id', 'DELETE /api/posts/:id']
    }
  });
});

// Mount Routes (MVC Pattern)
app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes);

// Global 404 Handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

// Start Express Server
app.listen(PORT, () => {
  console.log(`==================================================`);
  console.log(`🚀 FounderLink MVC Backend running at: http://localhost:${PORT}`);
  console.log(`📡 API Endpoints ready at: http://localhost:${PORT}/api`);
  console.log(`==================================================`);
});
