import { Request } from 'express';

export function extractAccessToken(req: Request): string | null {
  const authHeader = req.headers.authorization;

  if (authHeader?.startsWith('Bearer ')) {
    return authHeader.slice(7);
  }

  return req?.cookies?.['access_token'] ?? null;
}
