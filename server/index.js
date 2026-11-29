import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import { db, writeAudit, hashPassword } from './db.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

const app = express();
const PORT = Number(process.env.PORT || 3001);
const ADMIN_PASS = process.env.ADMIN_PASS || 'robrun-admin';
const activeAdminTokens = new Set(['demo-admin-token']);
const activeUserSessions = new Map(); // token -> { userId, username }

app.use(cors());
app.use(express.json({ limit: '2mb' }));

function requireAdmin(req, res, next) {
  const token = req.headers['x-admin-token'];
  if (!token || !activeAdminTokens.has(String(token))) {
    return res.status(401).json({ error: 'Unauthorized admin session' });
  }
  next();
}

function mapMod(row) {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    category: row.category,
    tier: row.tier,
    version: row.version,
    fpsDelta: row.fps_delta,
    sizeMb: row.size_mb,
    downloads: row.downloads,
    cdnUrl: row.cdn_url,
    previewBefore: row.preview_before,
    previewAfter: row.preview_after,
    thumbnail: row.thumbnail,
    descRu: row.desc_ru,
    descEn: row.desc_en,
    isPublished: Boolean(row.is_published),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

// Health
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, mode: 'sqlite', engine: 'node:sqlite', version: '2.4.1' });
});

// Admin auth
app.post('/api/auth/admin', (req, res) => {
  const { password } = req.body || {};
  if (password !== ADMIN_PASS) {
    return res.status(401).json({ error: 'Invalid admin password' });
  }
  const token = crypto.randomBytes(24).toString('hex');
  activeAdminTokens.add(token);
  writeAudit('admin', 'LOGIN', 'admin-console', 'Admin authenticated via password');
  res.json({ token, role: 'superadmin' });
});

// User auth (Cabinet)
function mapUser(u) {
  return {
    id: u.id,
    username: u.username,
    email: u.email,
    discord_tag: u.discord_tag,
    plan: u.plan,
    hwid: u.hwid,
    status: u.status,
    created_at: u.created_at,
  };
}

app.post('/api/auth/register', (req, res) => {
  const { username, email, password, discord_tag } = req.body || {};
  if (!username || !email || !password) {
    return res.status(400).json({ error: 'Username, email and password are required' });
  }
  const cleanUser = String(username).trim();
  const cleanEmail = String(email).trim().toLowerCase();

  const existing = db.prepare('SELECT id FROM users WHERE LOWER(username) = LOWER(?) OR LOWER(email) = ?').get(cleanUser, cleanEmail);
  if (existing) {
    return res.status(409).json({ error: 'Username or email already registered' });
  }

  const id = `usr-${crypto.randomUUID().slice(0, 8)}`;
  const hash = hashPassword(password);
  const now = new Date().toISOString();
  const discord = discord_tag ? String(discord_tag).trim() : `${cleanUser}#0001`;

  db.prepare(`
    INSERT INTO users (id, username, email, password_hash, discord_tag, plan, hwid, status, created_at)
    VALUES (?, ?, ?, ?, ?, 'FREE', NULL, 'ACTIVE', ?)
  `).run(id, cleanUser, cleanEmail, hash, discord, now);

  const token = `usr_tok_${crypto.randomBytes(24).toString('hex')}`;
  activeUserSessions.set(token, { userId: id, username: cleanUser });
  writeAudit(cleanUser, 'USER_REGISTER', id, `Registered with ${cleanEmail}`);

  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(id);
  res.status(201).json({ token, user: mapUser(user) });
});

app.post('/api/auth/login', (req, res) => {
  const { login, password } = req.body || {};
  if (!login || !password) {
    return res.status(400).json({ error: 'Login and password are required' });
  }
  const cleanLogin = String(login).trim().toLowerCase();
  const user = db.prepare('SELECT * FROM users WHERE LOWER(username) = ? OR LOWER(email) = ?').get(cleanLogin, cleanLogin);
  if (!user) {
    return res.status(401).json({ error: 'User not found' });
  }
  if (user.status === 'BANNED') {
    return res.status(403).json({ error: 'Account has been suspended' });
  }

  const hash = hashPassword(password);
  if (user.password_hash !== hash) {
    return res.status(401).json({ error: 'Invalid password' });
  }

  const token = `usr_tok_${crypto.randomBytes(24).toString('hex')}`;
  activeUserSessions.set(token, { userId: user.id, username: user.username });
  writeAudit(user.username, 'USER_LOGIN', user.id, 'User signed in');

  res.json({ token, user: mapUser(user) });
});

app.get('/api/auth/me', (req, res) => {
  const authHeader = req.headers['authorization'] || '';
  const token = authHeader.replace(/^Bearer\s+/i, '').trim();
  const session = activeUserSessions.get(token);
  if (!session) {
    return res.status(401).json({ error: 'Not authenticated' });
  }
  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(session.userId);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  res.json({ user: mapUser(user) });
});

app.post('/api/auth/logout', (req, res) => {
  const authHeader = req.headers['authorization'] || '';
  const token = authHeader.replace(/^Bearer\s+/i, '').trim();
  activeUserSessions.delete(token);
  res.json({ ok: true });
});

// Public / Admin Mods
app.get('/api/mods', (req, res) => {
  const includeHidden = req.query.all === '1';
  const rows = includeHidden
    ? db.prepare('SELECT * FROM mods ORDER BY updated_at DESC').all()
    : db.prepare('SELECT * FROM mods WHERE is_published = 1 ORDER BY downloads DESC').all();
  res.json(rows.map(mapMod));
});

app.post('/api/mods', requireAdmin, (req, res) => {
  const b = req.body || {};
  if (!b.title || !b.category || !b.tier) {
    return res.status(400).json({ error: 'title, category and tier are required' });
  }
  const now = new Date().toISOString();
  const id = `mod-${crypto.randomUUID().slice(0, 8)}`;
  const slug =
    (b.slug || b.title)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') +
    '-' +
    id.slice(-4);

  db.prepare(`
    INSERT INTO mods (
      id, slug, title, category, tier, version, fps_delta, size_mb, downloads,
      cdn_url, preview_before, preview_after, thumbnail, desc_ru, desc_en,
      is_published, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    id,
    slug,
    b.title,
    b.category,
    b.tier,
    b.version || 'v1.0.0',
    b.fpsDelta || '+15 FPS',
    Number(b.sizeMb || 420),
    0,
    b.cdnUrl || `https://cdn.robrun.graphics/packs/${slug}.rrgp`,
    b.previewBefore || './assets/generated/redux-before.png',
    b.previewAfter || './assets/generated/redux-after.png',
    b.thumbnail || './assets/noir/keyart-noir-harbor-heist.png',
    b.descRu || 'Новая сборка кастомизации ROB RUN.',
    b.descEn || 'New ROB RUN visual customization pack.',
    b.isPublished === false ? 0 : 1,
    now,
    now
  );

  writeAudit('admin', 'CREATE_MOD', b.title, `Tier=${b.tier}, Category=${b.category}`);
  const created = db.prepare('SELECT * FROM mods WHERE id = ?').get(id);
  res.status(201).json(mapMod(created));
});

app.put('/api/mods/:id', requireAdmin, (req, res) => {
  const { id } = req.params;
  const existing = db.prepare('SELECT * FROM mods WHERE id = ?').get(id);
  if (!existing) return res.status(404).json({ error: 'Mod not found' });

  const b = req.body || {};
  const now = new Date().toISOString();

  db.prepare(`
    UPDATE mods SET
      title = ?, category = ?, tier = ?, version = ?, fps_delta = ?, size_mb = ?,
      cdn_url = ?, preview_before = ?, preview_after = ?, thumbnail = ?,
      desc_ru = ?, desc_en = ?, is_published = ?, updated_at = ?
    WHERE id = ?
  `).run(
    b.title ?? existing.title,
    b.category ?? existing.category,
    b.tier ?? existing.tier,
    b.version ?? existing.version,
    b.fpsDelta ?? existing.fps_delta,
    Number(b.sizeMb ?? existing.size_mb),
    b.cdnUrl ?? existing.cdn_url,
    b.previewBefore ?? existing.preview_before,
    b.previewAfter ?? existing.preview_after,
    b.thumbnail ?? existing.thumbnail,
    b.descRu ?? existing.desc_ru,
    b.descEn ?? existing.desc_en,
    b.isPublished === undefined ? existing.is_published : b.isPublished ? 1 : 0,
    now,
    id
  );

  writeAudit('admin', 'UPDATE_MOD', b.title ?? existing.title, `Updated mod ${id}`);
  const updated = db.prepare('SELECT * FROM mods WHERE id = ?').get(id);
  res.json(mapMod(updated));
});

app.delete('/api/mods/:id', requireAdmin, (req, res) => {
  const { id } = req.params;
  const existing = db.prepare('SELECT * FROM mods WHERE id = ?').get(id);
  if (!existing) return res.status(404).json({ error: 'Mod not found' });

  db.prepare('DELETE FROM mods WHERE id = ?').run(id);
  writeAudit('admin', 'DELETE_MOD', existing.title, `Deleted mod ${id}`);
  res.json({ deleted: true, id });
});

app.post('/api/mods/:id/download', (req, res) => {
  const { id } = req.params;
  const existing = db.prepare('SELECT * FROM mods WHERE id = ?').get(id);
  if (!existing) return res.status(404).json({ error: 'Mod not found' });

  db.prepare('UPDATE mods SET downloads = downloads + 1 WHERE id = ?').run(id);
  const updated = db.prepare('SELECT * FROM mods WHERE id = ?').get(id);
  res.json(mapMod(updated));
});

// License Keys
app.get('/api/keys', requireAdmin, (_req, res) => {
  const rows = db.prepare('SELECT * FROM license_keys ORDER BY created_at DESC').all();
  res.json(rows);
});

app.post('/api/keys/generate', requireAdmin, (req, res) => {
  const { plan = 'PRO_MONTH', count = 1 } = req.body || {};
  const safeCount = Math.min(20, Math.max(1, Number(count)));
  const now = new Date().toISOString();
  const created = [];
  const prefix = plan === 'SYNDICATE_LIFETIME' ? 'RRG-LIFE' : 'RRG-PRO';

  const insert = db.prepare(`
    INSERT INTO license_keys (id, code, plan, status, bound_hwid, owner_name, expires_at, created_at)
    VALUES (?, ?, ?, 'UNUSED', NULL, NULL, NULL, ?)
  `);

  for (let i = 0; i < safeCount; i++) {
    const id = `key-${crypto.randomUUID().slice(0, 8)}`;
    const seg1 = crypto.randomBytes(2).toString('hex').toUpperCase();
    const seg2 = crypto.randomBytes(2).toString('hex').toUpperCase();
    const code = `${prefix}-${seg1}-${seg2}`;
    insert.run(id, code, plan, now);
    created.push(db.prepare('SELECT * FROM license_keys WHERE id = ?').get(id));
  }

  writeAudit('admin', 'GENERATE_KEYS', `${safeCount}x ${plan}`, created.map((k) => k.code).join(', '));
  res.status(201).json(created);
});

app.patch('/api/keys/:id', requireAdmin, (req, res) => {
  const { id } = req.params;
  const existing = db.prepare('SELECT * FROM license_keys WHERE id = ?').get(id);
  if (!existing) return res.status(404).json({ error: 'Key not found' });

  const { action } = req.body || {};
  if (action === 'reset_hwid') {
    db.prepare('UPDATE license_keys SET bound_hwid = NULL WHERE id = ?').run(id);
    writeAudit('admin', 'RESET_HWID', existing.code, 'Cleared HWID binding');
  } else if (action === 'revoke') {
    db.prepare("UPDATE license_keys SET status = 'REVOKED' WHERE id = ?").run(id);
    writeAudit('admin', 'REVOKE_KEY', existing.code, 'License key revoked');
  } else if (action === 'restore') {
    const nextStatus = existing.owner_name ? 'ACTIVE' : 'UNUSED';
    db.prepare('UPDATE license_keys SET status = ? WHERE id = ?').run(nextStatus, id);
    writeAudit('admin', 'RESTORE_KEY', existing.code, `Restored key to ${nextStatus}`);
  }

  res.json(db.prepare('SELECT * FROM license_keys WHERE id = ?').get(id));
});

app.post('/api/keys/redeem', (req, res) => {
  const { code, username = 'ClientRunner', hwid = 'HWID-WEB-CLIENT' } = req.body || {};
  if (!code) return res.status(400).json({ error: 'Key code required' });

  const normalized = String(code).trim().toUpperCase();
  const key = db.prepare('SELECT * FROM license_keys WHERE code = ?').get(normalized);
  if (!key) return res.status(404).json({ error: 'License key not found' });
  if (key.status === 'REVOKED') return res.status(403).json({ error: 'License key has been revoked' });
  if (key.status === 'ACTIVE' && key.bound_hwid && key.bound_hwid !== hwid) {
    return res.status(403).json({ error: 'Key already bound to another HWID' });
  }

  const expiresAt =
    key.plan === 'SYNDICATE_LIFETIME'
      ? null
      : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();

  db.prepare(`
    UPDATE license_keys SET status = 'ACTIVE', owner_name = ?, bound_hwid = ?, expires_at = ?
    WHERE id = ?
  `).run(username, hwid, expiresAt, key.id);

  writeAudit(username, 'REDEEM_KEY', normalized, `Activated ${key.plan}`);
  res.json({
    activated: true,
    plan: key.plan === 'SYNDICATE_LIFETIME' ? 'LIFETIME' : 'PRO',
    key: db.prepare('SELECT * FROM license_keys WHERE id = ?').get(key.id),
  });
});

// Users & Orders
app.get('/api/users', requireAdmin, (_req, res) => {
  res.json(db.prepare('SELECT * FROM users ORDER BY created_at DESC').all());
});

app.patch('/api/users/:id', requireAdmin, (req, res) => {
  const { id } = req.params;
  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(id);
  if (!user) return res.status(404).json({ error: 'User not found' });

  const b = req.body || {};
  db.prepare('UPDATE users SET plan = ?, status = ?, hwid = ? WHERE id = ?').run(
    b.plan ?? user.plan,
    b.status ?? user.status,
    b.resetHwid ? null : b.hwid ?? user.hwid,
    id
  );
  writeAudit('admin', 'UPDATE_USER', user.username, `plan=${b.plan ?? user.plan}, status=${b.status ?? user.status}`);
  res.json(db.prepare('SELECT * FROM users WHERE id = ?').get(id));
});

app.get('/api/orders', requireAdmin, (_req, res) => {
  res.json(db.prepare('SELECT * FROM orders ORDER BY created_at DESC').all());
});

app.post('/api/orders/checkout', (req, res) => {
  const { username = 'GuestRunner', plan = 'PRO_MONTH', paymentMethod = 'Card / SBP', autoActivate = false, hwid } = req.body || {};
  const isLife = plan === 'SYNDICATE_LIFETIME';
  const amountRub = isLife ? 1490 : 349;
  const amountUsd = isLife ? 19.99 : 4.99;
  const now = new Date().toISOString();
  const orderId = `ORD-${Math.floor(1050 + Math.random() * 8900)}`;

  // Check if existing user exists
  const existingUser = db.prepare('SELECT * FROM users WHERE LOWER(username) = LOWER(?)').get(String(username).trim());
  const userId = existingUser ? existingUser.id : `usr-${crypto.randomUUID().slice(0, 6)}`;

  db.prepare(`
    INSERT INTO orders (id, user_id, username, plan, amount_rub, amount_usd, status, payment_method, created_at)
    VALUES (?, ?, ?, ?, ?, ?, 'PAID', ?, ?)
  `).run(orderId, userId, username, plan, amountRub, amountUsd, paymentMethod, now);

  const keyId = `key-${crypto.randomUUID().slice(0, 8)}`;
  const prefix = isLife ? 'RRG-LIFE' : 'RRG-PRO';
  const code = `${prefix}-${crypto.randomBytes(2).toString('hex').toUpperCase()}-${crypto.randomBytes(2).toString('hex').toUpperCase()}`;

  const targetPlan = isLife ? 'LIFETIME' : 'PRO';
  const boundHwid = autoActivate ? (hwid || (existingUser ? existingUser.hwid : null) || 'HWID-AUTO-ACTIVATE') : null;
  const keyStatus = autoActivate ? 'ACTIVE' : 'UNUSED';
  const expiresAt = autoActivate && !isLife ? new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString() : null;

  db.prepare(`
    INSERT INTO license_keys (id, code, plan, status, bound_hwid, owner_name, expires_at, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(keyId, code, plan, keyStatus, boundHwid, username, expiresAt, now);

  // If user exists and autoActivate is requested, upgrade user plan immediately
  if (existingUser && autoActivate) {
    db.prepare('UPDATE users SET plan = ?, hwid = COALESCE(hwid, ?) WHERE id = ?').run(targetPlan, boundHwid, existingUser.id);
  }

  writeAudit(username, 'CHECKOUT_PAID', orderId, `${plan} • ${amountRub} RUB -> issued ${code}${autoActivate ? ' (Auto-activated)' : ''}`);
  
  const updatedUser = existingUser ? mapUser(db.prepare('SELECT * FROM users WHERE id = ?').get(existingUser.id)) : null;

  res.status(201).json({
    order: db.prepare('SELECT * FROM orders WHERE id = ?').get(orderId),
    licenseCode: code,
    autoActivated: Boolean(autoActivate),
    plan: targetPlan,
    user: updatedUser,
  });
});

// Analytics Dashboard
app.get('/api/analytics', requireAdmin, (_req, res) => {
  const modsTotal = db.prepare('SELECT COUNT(*) as total, SUM(downloads) as downloads FROM mods').get();
  const publishedMods = db.prepare('SELECT COUNT(*) as cnt FROM mods WHERE is_published = 1').get().cnt;
  const activeKeys = db.prepare("SELECT COUNT(*) as cnt FROM license_keys WHERE status = 'ACTIVE'").get().cnt;
  const paidOrders = db.prepare("SELECT SUM(amount_rub) as rub, SUM(amount_usd) as usd, COUNT(*) as cnt FROM orders WHERE status = 'PAID'").get();
  const recentLogs = db.prepare('SELECT * FROM audit_logs ORDER BY id DESC LIMIT 12').all();

  res.json({
    totalMods: modsTotal.total || 0,
    publishedMods,
    totalDownloads: modsTotal.downloads || 0,
    activeSubscriptions: activeKeys,
    revenueRub: paidOrders.rub || 0,
    revenueUsd: Number((paidOrders.usd || 0).toFixed(2)),
    ordersCount: paidOrders.cnt || 0,
    recentLogs,
  });
});

// Desktop Launcher Handshake & Manifest API
app.get('/api/launcher/manifest.json', (_req, res) => {
  const rows = db.prepare('SELECT * FROM mods WHERE is_published = 1 ORDER BY downloads DESC').all();
  res.json({
    launcherVersion: '2.4.1',
    gameTarget: 'ROB RUN (Steam)',
    updatedAt: new Date().toISOString(),
    packages: rows.map((m) => ({
      id: m.id,
      slug: m.slug,
      title: m.title,
      category: m.category,
      tier: m.tier,
      version: m.version,
      sizeMb: m.size_mb,
      cdnUrl: m.cdn_url,
      sha256: crypto.createHash('sha256').update(`${m.id}:${m.version}`).digest('hex'),
    })),
  });
});

app.post('/api/launcher/auth', (req, res) => {
  const { code, hwid } = req.body || {};
  if (!code || !hwid) {
    return res.status(400).json({ authorized: false, error: 'code and hwid required' });
  }
  const key = db.prepare('SELECT * FROM license_keys WHERE code = ?').get(String(code).trim().toUpperCase());
  if (!key) return res.status(404).json({ authorized: false, error: 'Key not found' });
  if (key.status === 'REVOKED') return res.status(403).json({ authorized: false, error: 'Key revoked' });

  if (!key.bound_hwid) {
    db.prepare("UPDATE license_keys SET status = 'ACTIVE', bound_hwid = ? WHERE id = ?").run(hwid, key.id);
  } else if (key.bound_hwid !== hwid) {
    return res.status(403).json({ authorized: false, error: 'HWID mismatch' });
  }

  res.json({
    authorized: true,
    plan: key.plan,
    owner: key.owner_name || 'Runner',
    hwid,
    expiresAt: key.expires_at,
  });
});

// Serve built static frontend in production
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get('/{*splat}', (_req, res) => {
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`ROB RUN GRAPHICS Commercial API running at http://127.0.0.1:${PORT}`);
});
