import {
  checkRateLimit,
  dispatchTwilioSms,
  isValidE164,
  normalizeE164,
  readJsonBody,
  sanitizeField,
  sendJson,
  type ApiRequest,
  type ApiResponse,
} from './_twilio';

interface SendAlertBody {
  phoneNumber?: string;
  zoneCode?: string;
  zoneName?: string;
  crestEta?: string;
  waterDelta?: string;
  evacuationShelter?: string;
  evacuationRoute?: string;
  meshCode?: string;
}

export default async function handler(
  req: ApiRequest,
  res: ApiResponse
): Promise<void> {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    sendJson(res, 405, { ok: false, error: 'Method not allowed' });
    return;
  }

  try {
    const body = await readJsonBody<SendAlertBody>(req);
    const to = normalizeE164(sanitizeField(body.phoneNumber, '', 24));

    if (!isValidE164(to)) {
      sendJson(res, 400, {
        ok: false,
        error: 'Invalid mobile number. Include country code in E.164 format (e.g. +15550199999).',
      });
      return;
    }

    if (!checkRateLimit(`sms:${to}`)) {
      sendJson(res, 429, {
        ok: false,
        error: 'Rate limit reached for this number. Please wait 15 minutes before sending more test alerts.',
      });
      return;
    }

    const zoneCode = sanitizeField(body.zoneCode, 'ZONE-04', 24);
    const zoneName = sanitizeField(body.zoneName, 'River Basin B', 60);
    const crestEta = sanitizeField(body.crestEta, '38 mins', 32);
    const waterDelta = sanitizeField(body.waterDelta, '+1.8m', 16);
    const shelter = sanitizeField(body.evacuationShelter, 'Designated Ridge Shelter', 72);
    const route = sanitizeField(body.evacuationRoute, 'Move to high ground immediately', 96);
    const meshCode = sanitizeField(body.meshCode, 'MESH-SOS-Z04-891A', 32);

    const smsBody = `[TECH PLUS PRE-ALERT] ${zoneCode} (${zoneName}): Crest ETA ${crestEta} (${waterDelta}). Route: ${route} -> ${shelter}. Offline Code: ${meshCode}`;

    const result = await dispatchTwilioSms({ to, body: smsBody });
    if (!result.ok) {
      sendJson(res, result.statusCode, { ok: false, error: result.error });
      return;
    }

    sendJson(res, 200, {
      ok: true,
      sid: result.sid,
      status: result.twilioStatus,
      to: result.to,
      message: `Pre-flood alert SMS queued via Twilio (SID: ${result.sid}).`,
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Unexpected server error';
    sendJson(res, 500, { ok: false, error: msg });
  }
}
