import 'dotenv/config';
import { connectDB } from './config/db.js';
import { createApp } from './app.js';

const PORT = Number(process.env.PORT) || 4000;

async function start() {
  try {
    await connectDB();
    console.log('[DB] Connected to MongoDB.');
  } catch (err) {
    console.error('[DB] Initial connection failed:', err instanceof Error ? err.message : err);
    console.error('[DB] Server will start in degraded mode until MongoDB is reachable.');
  }

  const app = createApp();
  app.listen(PORT, () => {
    console.log(`[API] NEXT ID server listening on http://localhost:${PORT}`);
  });
}

start();
