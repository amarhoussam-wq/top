import crypto from 'node:crypto';
import type { Request, Response, NextFunction } from 'express';

export function createAdminAuth(envVarName: 'ADMIN_PASSWORD' | 'PARTNER_ADMIN_PASSWORD') {
  return (req: Request, res: Response, next: NextFunction): void => {
    const rawEnv = process.env[envVarName]?.trim() || '';
    const configuredPassword = rawEnv.replace(/^(['"])(.*)\1$/, '$2').trim();
    if (!configuredPassword) {
      res.status(503).json({
        error: `Admin dashboard is disabled because ${envVarName} is not configured on the server.`,
      });
      return;
    }

    const b64Key = req.header('x-admin-key-b64');
    const headerKey = req.header('x-admin-key');
    const authHeader = req.header('authorization');
    const bearerKey = authHeader?.startsWith('Bearer ') ? authHeader.slice(7).trim() : undefined;

    let provided = headerKey || bearerKey || '';
    if (b64Key) {
      try {
        provided = Buffer.from(b64Key, 'base64').toString('utf8');
      } catch {
        provided = '';
      }
    }

    const expectedBuf = Buffer.from(configuredPassword, 'utf8');
    const providedBuf = Buffer.from(provided, 'utf8');

    if (
      expectedBuf.length === 0 ||
      providedBuf.length !== expectedBuf.length ||
      !crypto.timingSafeEqual(providedBuf, expectedBuf)
    ) {
      console.warn(
        `[Auth] ${envVarName} mismatch (expectedLen=${expectedBuf.length}, providedLen=${providedBuf.length})`
      );
      res.status(401).json({ error: `Invalid admin password (${envVarName}).` });
      return;
    }

    next();
  };
}

export const requireAdminAuth = createAdminAuth('ADMIN_PASSWORD');
export const requirePartnerAdminAuth = createAdminAuth('PARTNER_ADMIN_PASSWORD');
