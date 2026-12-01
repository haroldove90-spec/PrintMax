import type { IncomingMessage, ServerResponse } from 'node:http';
import { authenticateAdminUser } from '../../server/adminAuthService';

async function readJsonBody(req: IncomingMessage & { body?: any }): Promise<any> {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body);
    } catch {
      return {};
    }
  }
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  const raw = Buffer.concat(chunks).toString('utf8');
  if (!raw) return {};
  try {
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

export default async function handler(
  req: IncomingMessage & { method?: string; body?: any },
  res: ServerResponse
) {
  res.setHeader('Content-Type', 'application/json');

  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.end(JSON.stringify({ ok: false, error: 'Method not allowed' }));
    return;
  }

  const body = await readJsonBody(req);
  const result = await authenticateAdminUser({
    identifier: body?.identifier,
    password: body?.password,
    requestedRole: body?.requestedRole
  });

  res.statusCode = result.statusCode;
  res.end(JSON.stringify(result));
}
