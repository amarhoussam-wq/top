import express, { type Request, type Response, type NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { isDBConnected } from './config/db.js';
import { apiReadLimiter, sanitizeInput } from './middleware/security.js';
import profilesRouter from './routes/profiles.js';
import opportunitiesRouter from './routes/opportunities.js';
import activitiesRouter from './routes/activities.js';
import submissionsRouter from './routes/submissions.js';

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(
    cors({
      origin: process.env.CORS_ORIGIN || 'http://localhost:4321',
      methods: ['GET', 'POST', 'PATCH', 'DELETE'],
    })
  );
  app.use(express.json({ limit: '100kb' }));
  app.use(sanitizeInput);
  app.use('/api', apiReadLimiter);

  app.get('/api/health', (_req, res) => {
    const dbReady = isDBConnected();
    res.status(dbReady ? 200 : 503).json({
      status: dbReady ? 'ok' : 'degraded',
      database: dbReady ? 'connected' : 'disconnected',
      service: 'next-id-api',
      timestamp: new Date().toISOString(),
    });
  });

  // Guard data endpoints if DB is not connected
  app.use('/api', (_req, res, next) => {
    if (!isDBConnected()) {
      res.status(503).json({
        error: 'Database connection is currently unavailable. Please check MONGODB_URI.',
      });
      return;
    }
    next();
  });

  app.use('/api/profiles', profilesRouter);
  app.use('/api/opportunities', opportunitiesRouter);
  app.use('/api/activities', activitiesRouter);
  app.use('/api/submissions', submissionsRouter);

  app.use((_req, res) => {
    res.status(404).json({ error: 'Endpoint not found.' });
  });

  app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    console.error('[API Error]', err);
    res.status(500).json({ error: 'An internal server error occurred.' });
  });

  return app;
}
