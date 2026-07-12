import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import path from 'path';
import { fileURLToPath } from 'url';
import apiRouter from './router/apiRouter.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/heavixtech';

// Middleware
app.use(cors());
app.use(express.json());

// Resolve __dirname in ES module
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Serve static uploads
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api', apiRouter);

// Health check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'Server is running perfectly' });
});

// Database Connection & Server startup
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('Successfully connected to MongoDB Database.');
    app.listen(PORT, () => {
      console.log(`Express server is listening on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('CRITICAL: Database connection failed. Please ensure MongoDB is running local/cloud.', err.message);
    // Even if database fails, start the server so the APIs return error instead of hanging
    app.listen(PORT, () => {
      console.log(`Express server is listening on http://localhost:${PORT} (WITHOUT MONGODB CONNECTION)`);
    });
  });
