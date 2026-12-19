import 'dotenv/config';
import { connectDB, isDBConnected } from './config/db.js';
import { createApp } from './app.js';

const PORT = Number(process.env.PORT) || 4000;

async function tryConnect() {
  if (isDBConnected()) return;
  try {
    await connectDB();
    console.log('[DB] Connected to MongoDB.');
  } catch (err) {
    console.error('[DB] Connection failed:', err instanceof Error ? err.message : err);
    console.error('[DB] Retrying in 15 seconds...');
    setTimeout(tryConnect, 15000);
  }
}

async function start() {
  await tryConnect();

  const app = createApp();
  app.listen(PORT, () => {
    console.log(`[API] NEXT ID server listening on http://localhost:${PORT}`);
  });
}

start();
