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

interface EnrollBody {
  phoneNumber?: string;
  zoneCode?: string;
  zoneName?: string;
  loraBand?: string;
  channels?: string[];
  evacuationShelter?: string;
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
    const body = await readJsonBody<EnrollBody>(req);
    const to = normalizeE164(sanitizeField(body.phoneNumber, '', 24));

    if (!isValidE164(to)) {
      sendJson(res, 400, {
        ok: false,
        error: 'Invalid mobile number. Include country code in E.164 format (e.g. +15550199999).',
      });
      return;
    }

    const channels = Array.isArray(body.channels)
      ? body.channels.filter((c): c is string => typeof c === 'string')
      : ['SMS'];

    const zoneCode = sanitizeField(body.zoneCode, 'ZONE-04', 24);
    const zoneName = sanitizeField(body.zoneName, 'River Basin B', 60);
    const loraBand = sanitizeField(body.loraBand, '868 MHz', 32);
    const shelter = sanitizeField(body.evacuationShelter, 'Designated Ridge Shelter', 72);
    const meshCode = sanitizeField(body.meshCode, 'MESH-SOS-Z04-891A', 32);

    if (!channels.includes('SMS')) {
      sendJson(res, 200, {
        ok: true,
        enrolled: true,
        smsDispatched: false,
        message: `Enrolled ${to} for ${channels.join(', ')} alerts in ${zoneCode}.`,
      });
      return;
    }

    if (!checkRateLimit(`enroll:${to}`)) {
      sendJson(res, 429, {
        ok: false,
        error: 'Rate limit reached for this number. Please wait 15 minutes before re-enrolling.',
      });
      return;
    }

    const smsBody = `[TECH PLUS] Early flood warnings activated for ${zoneCode} (${zoneName}, ${loraBand}). Shelter: ${shelter}. Offline SOS Code: ${meshCode}.`;
    const result = await dispatchTwilioSms({ to, body: smsBody });

    if (!result.ok) {
      sendJson(res, result.statusCode, { ok: false, error: result.error });
      return;
    }

    sendJson(res, 200, {
      ok: true,
      enrolled: true,
      smsDispatched: true,
      sid: result.sid,
      status: result.twilioStatus,
      message: `Confirmation SMS sent to ${to} (SID: ${result.sid}).`,
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Unexpected server error';
    sendJson(res, 500, { ok: false, error: msg });
  }
}
