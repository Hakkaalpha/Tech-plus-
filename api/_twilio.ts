import type { IncomingMessage, ServerResponse } from 'node:http';

export interface ApiRequest extends IncomingMessage {
  body?: unknown;
}

export type ApiResponse = ServerResponse & {
  status?: (code: number) => ApiResponse;
  json?: (data: unknown) => void;
};

const rateBucket = new Map<string, number[]>();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;

export function sendJson(res: ApiResponse, statusCode: number, data: unknown): void {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(data));
}

export async function readJsonBody<T = Record<string, unknown>>(
  req: ApiRequest
): Promise<T> {
  if (req.body && typeof req.body === 'object') {
    return req.body as T;
  }
  if (typeof req.body === 'string') {
    return JSON.parse(req.body) as T;
  }

  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  const raw = Buffer.concat(chunks).toString('utf8').trim();
  if (!raw) return {} as T;
  return JSON.parse(raw) as T;
}

export function normalizeE164(phone: string): string {
  const cleaned = phone.trim().replace(/[\s()-]/g, '');
  if (cleaned.startsWith('00')) {
    return `+${cleaned.slice(2)}`;
  }
  return cleaned;
}

export function isValidE164(phone: string): boolean {
  return /^\+[1-9]\d{6,14}$/.test(phone);
}

export function sanitizeField(val: unknown, fallback = '', maxLen = 120): string {
  if (typeof val !== 'string') return fallback;
  return val.replace(/[\r\n]+/g, ' ').trim().slice(0, maxLen) || fallback;
}

export function checkRateLimit(key: string): boolean {
  const now = Date.now();
  const recent = (rateBucket.get(key) ?? []).filter((ts) => now - ts < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    rateBucket.set(key, recent);
    return false;
  }
  recent.push(now);
  rateBucket.set(key, recent);
  return true;
}

export interface TwilioDispatchResult {
  ok: boolean;
  statusCode: number;
  sid?: string;
  twilioStatus?: string;
  to?: string;
  error?: string;
}

export async function dispatchTwilioSms(params: {
  to: string;
  body: string;
}): Promise<TwilioDispatchResult> {
  const accountSid = process.env.TWILIO_ACCOUNT_SID?.trim();
  const authToken = process.env.TWILIO_AUTH_TOKEN?.trim();
  const fromNumber = process.env.TWILIO_FROM_NUMBER?.trim();

  if (!accountSid || !authToken || !fromNumber) {
    return {
      ok: false,
      statusCode: 503,
      error:
        'Twilio credentials are not configured. Set TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, and TWILIO_FROM_NUMBER in Vercel Environment Variables.',
    };
  }

  const endpoint = `https://api.twilio.com/2010-04-01/Accounts/${encodeURIComponent(
    accountSid
  )}/Messages.json`;

  const form = new URLSearchParams({
    To: params.to,
    From: fromNumber,
    Body: params.body,
  });

  const basicAuth = Buffer.from(`${accountSid}:${authToken}`).toString('base64');

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${basicAuth}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: form.toString(),
  });

  const payload = (await response.json().catch(() => ({}))) as {
    sid?: string;
    status?: string;
    to?: string;
    message?: string;
    code?: number;
  };

  if (!response.ok) {
    let hint = payload.message || `Twilio API error (${response.status})`;
    if (payload.code === 21608) {
      hint =
        'Twilio trial restriction: verify this recipient number in Twilio Console -> Verified Caller IDs or upgrade the account.';
    } else if (payload.code === 20003) {
      hint =
        'Twilio authentication failed: verify TWILIO_ACCOUNT_SID and TWILIO_AUTH_TOKEN.';
    }
    return {
      ok: false,
      statusCode: response.status >= 400 ? response.status : 502,
      error: hint,
    };
  }

  return {
    ok: true,
    statusCode: 200,
    sid: payload.sid,
    twilioStatus: payload.status,
    to: payload.to,
  };
}
