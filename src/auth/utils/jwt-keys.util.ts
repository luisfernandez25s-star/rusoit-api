import * as fs from 'fs';
import * as path from 'path';

const certsDir = path.join(__dirname, '../../../certs');

function resolveKey(
  envValue: string | undefined,
  defaultFileName: string,
): string {
  if (!envValue) {
    return fs.readFileSync(path.join(certsDir, defaultFileName), 'utf8');
  }

  const normalized = envValue.replace(/\\n/g, '\n');

  if (normalized.includes('-----BEGIN')) {
    return normalized;
  }

  if (fs.existsSync(normalized)) {
    return fs.readFileSync(normalized, 'utf8');
  }

  return normalized;
}

export function loadJwtPrivateKey(): string {
  return resolveKey(process.env.JWT_PRIVATE_KEY, 'jwtRS256.key');
}

export function loadJwtPublicKey(): string {
  return resolveKey(process.env.JWT_PUBLIC_KEY, 'jwtRS256.key.pub');
}

export function getAuthCookieOptions(maxAge: number) {
  const isProduction = process.env.NODE_ENV === 'production';

  return {
    httpOnly: true,
    secure: isProduction,
    sameSite: (isProduction ? 'none' : 'lax') as 'none' | 'lax',
    path: '/',
    maxAge,
  };
}
