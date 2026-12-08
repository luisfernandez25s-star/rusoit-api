import { randomInt, randomUUID, createHash } from 'crypto';

type OtpEntry = {
  userId: number;
  email: string;
  codeHash: string;
  expiresAt: number;
  attempts: number;
};

const OTP_TTL_MS = 10 * 60 * 1000;
const MAX_ATTEMPTS = 5;

/** Store en memoria para retos OTP de login. */
const otpStore = new Map<string, OtpEntry>();

function hashCode(code: string) {
  return createHash('sha256').update(code).digest('hex');
}

export function generateOtpCode() {
  return String(randomInt(0, 1_000_000)).padStart(6, '0');
}

export function createOtpChallenge(userId: number, email: string, code: string) {
  const challengeId = randomUUID();

  otpStore.set(challengeId, {
    userId,
    email,
    codeHash: hashCode(code),
    expiresAt: Date.now() + OTP_TTL_MS,
    attempts: 0,
  });

  return {
    challengeId,
    expiresInSeconds: Math.floor(OTP_TTL_MS / 1000),
  };
}

export function consumeOtpChallenge(challengeId: string, code: string) {
  const entry = otpStore.get(challengeId);

  if (!entry) {
    return { ok: false as const, reason: 'not_found' };
  }

  if (Date.now() > entry.expiresAt) {
    otpStore.delete(challengeId);
    return { ok: false as const, reason: 'expired' };
  }

  entry.attempts += 1;

  if (entry.attempts > MAX_ATTEMPTS) {
    otpStore.delete(challengeId);
    return { ok: false as const, reason: 'max_attempts' };
  }

  if (entry.codeHash !== hashCode(String(code ?? '').trim())) {
    return { ok: false as const, reason: 'invalid' };
  }

  otpStore.delete(challengeId);
  return {
    ok: true as const,
    userId: entry.userId,
    email: entry.email,
  };
}

export function maskEmail(email: string) {
  const [local, domain] = String(email).split('@');
  if (!local || !domain) return '***';
  const visible = local.slice(0, Math.min(2, local.length));
  return `${visible}***@${domain}`;
}
