import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import path from 'path';
import dns from 'dns';
import { fileURLToPath } from 'url';

// Force DNS resolution order to IPv4 first to fix SRV lookup failure on Node 18+ on Windows
dns.setDefaultResultOrder('ipv4first');
try {
  dns.setServers(['8.8.8.8', '8.8.4.4']);
} catch (e) {
  console.warn('Could not set custom DNS servers, using system default.');
}
import apiRouter from './router/apiRouter.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/heavixtech';

// Middleware
const clientUrl = process.env.CLIENT_URL;
app.use(cors({
  origin: clientUrl 
    ? clientUrl.split(',').map(url => url.trim().replace(/\/$/, '')) // remove trailing slash
    : (origin, callback) => callback(null, true), // Echo origin back to satisfy credentials: true
  credentials: true
}));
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
app.get('/', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'Welcome to HeavixTech API' });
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
