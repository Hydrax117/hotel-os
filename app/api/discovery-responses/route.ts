/**
 * Proxy for the discovery survey API.
 *
 * The browser talks to this Next.js route (same origin, no CORS issues);
 * this handler forwards to the NestJS backend at hotel-os-api, which stores
 * responses in Postgres via Prisma (model DiscoveryResponse).
 *
 *   POST /api/discovery-responses          — public, survey submissions
 *   GET  /api/discovery-responses          — admin only, x-admin-token header
 */

const API_BASE = (
  process.env.DISCOVERY_API_URL ??
  process.env.NEXT_PUBLIC_API_URL ??
  'http://localhost:3001'
).replace(/\/$/, '');
const API_URL = `${API_BASE}/api/v1/discovery-responses`;

function pick(obj: Record<string, unknown>, key: string): string | null {
  const v = obj[key];
  return typeof v === 'string' && v.trim() !== '' ? v.slice(0, 2000) : null;
}

function pickInt(obj: Record<string, unknown>, key: string): number | null {
  const v = obj[key];
  if (typeof v === 'string' && v.trim() !== '' && Number.isFinite(Number(v))) {
    return Math.trunc(Number(v));
  }
  if (typeof v === 'number' && Number.isFinite(v)) {
    return Math.trunc(v);
  }
  return null;
}

function sanitiseAnswers(answers: Record<string, unknown>): Record<string, unknown> {
  const clean: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(answers)) {
    if (typeof value === 'string') {
      clean[key] = value.slice(0, 5000);
    } else if (typeof value === 'number' && Number.isFinite(value)) {
      clean[key] = value;
    } else if (value === null || value === undefined) {
      clean[key] = null;
    } else {
      clean[key] = JSON.parse(JSON.stringify(value));
    }
  }
  return clean;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    return Response.json({ error: 'Invalid payload' }, { status: 400 });
  }

  const answers = body as Record<string, unknown>;
  const payload = {
    propertyType: pick(answers, 'propertyType'),
    role: pick(answers, 'role'),
    contact: pick(answers, 'contact'),
    roomCount: pickInt(answers, 'roomCount'),
    answers: sanitiseAnswers(answers),
    userAgent: (request.headers.get('user-agent') ?? '').slice(0, 300),
  };

  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    cache: 'no-store',
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    console.error(`Discovery API insert failed (${res.status})`, text.slice(0, 500));
    return Response.json({ error: 'Could not save response' }, { status: 502 });
  }

  const data = (await res.json().catch(() => ({}))) as Record<string, unknown>;
  return Response.json({ ok: true, ...(data.id ? { id: data.id } : {}) }, { status: 201 });
}

export async function GET(request: Request) {
  const adminToken = request.headers.get('x-admin-token');
  if (!adminToken) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const res = await fetch(API_URL, {
    headers: { 'x-admin-token': adminToken },
    cache: 'no-store',
  });

  if (res.status === 400) {
    return Response.json(
      { error: 'Server misconfigured: DISCOVERY_ADMIN_TOKEN not set on the API' },
      { status: 503 },
    );
  }
  if (!res.ok) {
    return Response.json({ error: 'Could not read responses' }, { status: 502 });
  }

  return Response.json(await res.json(), { status: 200 });
}
