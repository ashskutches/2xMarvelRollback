// 2XKO Marvel log reports: players send a ZIP of their logs from the app (Ctrl+F12), the admin's app downloads them.
//   POST /api/reports            body = ZIP (<= 300 MiB: Timestone desync dumps are ~100 MB), headers X-App-Version, X-Player (optional)
//   GET  /api/admin/reports      Authorization: Bearer $ADMIN_TOKEN -> {reports:[{id,receivedAt,appVersion,player,bytes}]}
//   GET  /api/admin/reports/:id  Authorization: Bearer $ADMIN_TOKEN -> the ZIP
//   GET  /health
// Storage: $DATA_DIR/reports (Railway volume). Kept 30 days, at most 400 reports. One report per IP per 30 s.
import { mkdirSync, readdirSync, readFileSync, writeFileSync, statSync, unlinkSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { randomBytes, timingSafeEqual } from 'node:crypto';

const DATA = process.env.DATA_DIR || '/data', DIR = join(DATA, 'reports'), TOKEN = process.env.ADMIN_TOKEN || '';
const MAX = 300 * 1024 * 1024, KEEP_MS = 30 * 86400000, KEEP_N = 400;
mkdirSync(DIR, { recursive: true });
const lastByIp = new Map();
const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'Content-Type': 'application/json' } });
const clean = (s, n) => String(s || '').replace(/[^\w .:\-#()@+]/g, '').slice(0, n);
function admin(req) {
  const h = req.headers.get('authorization') || '', t = h.startsWith('Bearer ') ? h.slice(7) : '';
  return TOKEN.length >= 16 && t.length === TOKEN.length && timingSafeEqual(Buffer.from(t), Buffer.from(TOKEN));
}
function list() {
  return readdirSync(DIR).filter(f => f.endsWith('.json')).map(f => { try { return JSON.parse(readFileSync(join(DIR, f), 'utf8')); } catch { return null; } })
    .filter(Boolean).sort((a, b) => b.receivedAt.localeCompare(a.receivedAt));
}
function prune() {
  const all = list(), now = Date.now();
  all.forEach((r, i) => { if (i >= KEEP_N || now - Date.parse(r.receivedAt) > KEEP_MS) for (const e of ['.json', '.zip']) { const p = join(DIR, r.id + e); if (existsSync(p)) unlinkSync(p); } });
}
Bun.serve({
  port: Number(process.env.PORT || 3000),
  maxRequestBodySize: MAX + 1024,
  async fetch(req, server) {
    const url = new URL(req.url), path = url.pathname;
    try {
      if (path === '/health') return json({ ok: true, service: '2xko-marvel-logs' });
      if (path === '/api/reports' && req.method === 'POST') {
        const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() || server.requestIP(req)?.address || '?';
        const now = Date.now();
        if (now - (lastByIp.get(ip) || 0) < 30000) return json({ error: 'A report was just sent - wait 30 seconds.' }, 429);
        const body = Buffer.from(await req.arrayBuffer());
        if (body.length < 22 || body.length > MAX || body.readUInt32LE(0) !== 0x04034b50) return json({ error: 'Not a ZIP (or too big).' }, 400);
        lastByIp.set(ip, now);
        const id = new Date(now).toISOString().replace(/[-:]/g, '').replace(/\..*/, '') + '-' + randomBytes(3).toString('hex');
        const meta = { id, receivedAt: new Date(now).toISOString(), appVersion: clean(req.headers.get('x-app-version'), 20),
                       player: clean(req.headers.get('x-player'), 40), bytes: body.length };
        writeFileSync(join(DIR, id + '.zip'), body);
        writeFileSync(join(DIR, id + '.json'), JSON.stringify(meta));
        prune();
        return json({ id }, 201);
      }
      if (path === '/api/admin/reports' && req.method === 'GET') {
        if (!admin(req)) return json({ error: 'no' }, 401);
        return json({ reports: list() });
      }
      const m = path.match(/^\/api\/admin\/reports\/([0-9TZ]+-[0-9a-f]{6})$/);
      if (m && req.method === 'GET') {
        if (!admin(req)) return json({ error: 'no' }, 401);
        const p = join(DIR, m[1] + '.zip');
        if (!existsSync(p)) return json({ error: 'not found' }, 404);
        return new Response(readFileSync(p), { headers: { 'Content-Type': 'application/zip' } });
      }
      return json({ error: 'not found' }, 404);
    } catch (e) { return json({ error: 'server error' }, 500); }
  },
});
console.log('2XKO Marvel logs on', process.env.PORT || 3000, 'data', DIR, TOKEN ? '(admin token set)' : '(NO ADMIN_TOKEN - admin endpoints closed)');
