import express from 'express';
import cors from 'cors';
import 'dotenv/config';

import { clerkMiddleware, requireAuth } from '@clerk/express';

import aiRouter from './routes/aiRoutes.js';
import userRouter from './routes/userRoutes.js';
import connectCloudinary from './configs/cloudinary.js';

const app = express();

// Connect to Cloudinary
await connectCloudinary();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(clerkMiddleware()); // Auth middleware for Clerk

// Root route
app.get('/', (req, res) => {
  res.send('Server is Live!');
});

// Protected routes (require authentication)
app.use(requireAuth()); // Applies to all routes below this

app.use('/api/ai', aiRouter);
app.use('/api/user', userRouter);

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
