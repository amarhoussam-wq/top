import express, { type Request, type Response, type NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { isDBConnected } from './config/db.js';
import { apiReadLimiter, sanitizeInput } from './middleware/security.js';
import profilesRouter from './routes/profiles.js';
import opportunitiesRouter from './routes/opportunities.js';
import activitiesRouter from './routes/activities.js';
import submissionsRouter from './routes/submissions.js';
import adminRouter, { createAdminRouter } from './routes/admin.js';
import { requirePartnerAdminAuth } from './middleware/adminAuth.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function createApp() {
  const app = express();

  app.set('trust proxy', 1);

  app.use(
    helmet({
      contentSecurityPolicy: false,
    })
  );

  if (process.env.CORS_ORIGIN) {
    app.use(
      cors({
        origin: process.env.CORS_ORIGIN.split(',').map((o) => o.trim()),
        methods: ['GET', 'POST', 'PATCH', 'DELETE'],
      })
    );
  } else {
    app.use(
      cors({
        origin: 'http://localhost:4321',
        methods: ['GET', 'POST', 'PATCH', 'DELETE'],
      })
    );
  }

  app.use(express.json({ limit: '4mb' }));
  app.use(sanitizeInput);
  app.use('/api', apiReadLimiter);

  app.get('/api/health', (_req, res) => {
    const dbReady = isDBConnected();
    res.status(dbReady ? 200 : 503).json({
      status: dbReady ? 'ok' : 'degraded',
      database: dbReady ? 'connected' : 'disconnected',
      service: 'next-id-api',
      hasAdminPassword: Boolean(process.env.ADMIN_PASSWORD?.trim()),
      hasPartnerAdminPassword: Boolean(process.env.PARTNER_ADMIN_PASSWORD?.trim()),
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
  app.use('/api/admin', adminRouter);
  app.use('/api/partner-admin', createAdminRouter('partner', requirePartnerAdminAuth));

  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'Endpoint not found.' });
  });

  // Serve Astro static frontend build in production (e.g. Coolify single-container deployment)
  const candidateDistPaths = [
    path.resolve(process.cwd(), 'dist'),
    path.resolve(__dirname, '../../dist'),
  ];
  const clientDistDir = candidateDistPaths.find((dir) =>
    fs.existsSync(path.join(dir, 'index.html'))
  );
  if (clientDistDir) {
    app.use(express.static(clientDistDir));
    app.get('*', (_req, res) => {
      res.status(404).sendFile(path.join(clientDistDir, 'index.html'));
    });
  }

  app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    console.error('[API Error]', err);
    res.status(500).json({ error: 'An internal server error occurred.' });
  });

  return app;
}
