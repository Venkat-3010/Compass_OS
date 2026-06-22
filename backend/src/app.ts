import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import authRoutes from './routes/auth';
import thoughtsRoutes from './routes/thoughts';
import decisionsRoutes from './routes/decisions';
import experimentsRoutes from './routes/experiments';
import lessonsRoutes from './routes/lessons';
import reviewsRoutes from './routes/reviews';
import aiCoachRoutes from './routes/aiCoach';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => res.status(200).json({ status: 'ok' }));

// Versioned API routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/thoughts', thoughtsRoutes);
app.use('/api/v1/decisions', decisionsRoutes);
app.use('/api/v1/experiments', experimentsRoutes);
app.use('/api/v1/lessons', lessonsRoutes);
app.use('/api/v1/reviews', reviewsRoutes);
app.use('/api/v1/ai', aiCoachRoutes);

// Unversioned aliases (as specified in task)
app.use('/api/auth', authRoutes);
app.use('/api/thoughts', thoughtsRoutes);
app.use('/api/decisions', decisionsRoutes);
app.use('/api/experiments', experimentsRoutes);
app.use('/api/lessons', lessonsRoutes);
app.use('/api/reviews', reviewsRoutes);
app.use('/api/ai', aiCoachRoutes);

export default app;
