/**
 * In-memory sliding window rate limiter untuk pengiriman form publik.
 * Batasan: Default maksimal 600 kiriman per 10 menit per IP (dapat diubah via env FORM_RATE_LIMIT_MAX).
 * Catatan: Rate limiter ini berbasis memori proses (in-memory) sesuai batasan tanpa perubahan skema.
 * Pada lingkungan multi-instance/serverless cold start, state memori akan terisolasi per instance.
 */

interface RateLimitRecord {
  timestamps: number[];
}

const WINDOW_MS = 10 * 60 * 1000; // 10 menit

// Konfigurasi limit via environment variable FORM_RATE_LIMIT_MAX (default 600 untuk jaringan NAT sekolah)
function getMaxRequests(): number {
  const envVal = process.env.FORM_RATE_LIMIT_MAX;
  if (envVal) {
    const parsed = parseInt(envVal, 10);
    if (!isNaN(parsed) && parsed > 0) {
      return parsed;
    }
  }
  return 600;
}

const ipStore = new Map<string, RateLimitRecord>();

// Pembersihan berkala untuk mencegah kebocoran memori
const CLEANUP_INTERVAL_MS = 5 * 60 * 1000;
let lastCleanup = Date.now();

function cleanupStaleRecords(): void {
  const now = Date.now();
  if (now - lastCleanup < CLEANUP_INTERVAL_MS) return;

  lastCleanup = now;
  const cutoff = now - WINDOW_MS;

  for (const [ip, record] of ipStore.entries()) {
    const fresh = record.timestamps.filter((t) => t > cutoff);
    if (fresh.length === 0) {
      ipStore.delete(ip);
    } else {
      record.timestamps = fresh;
    }
  }
}

export interface RateLimitCheckResult {
  allowed: boolean;
  remainingSeconds: number;
}

export function checkPublicFormRateLimit(clientIp: string, maxRequests = getMaxRequests()): RateLimitCheckResult {
  cleanupStaleRecords();

  const now = Date.now();
  const cutoff = now - WINDOW_MS;

  const record = ipStore.get(clientIp) || { timestamps: [] };
  const validTimestamps = record.timestamps.filter((t) => t > cutoff);

  if (validTimestamps.length >= maxRequests) {
    const oldestTimestamp = validTimestamps[0];
    const waitMs = oldestTimestamp + WINDOW_MS - now;
    const remainingSeconds = Math.max(1, Math.ceil(waitMs / 1000));
    return {
      allowed: false,
      remainingSeconds,
    };
  }

  validTimestamps.push(now);
  ipStore.set(clientIp, { timestamps: validTimestamps });

  return {
    allowed: true,
    remainingSeconds: 0,
  };
}

