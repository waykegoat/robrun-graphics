import { DatabaseSync } from 'node:sqlite';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export function hashPassword(plain) {
  return crypto.createHash('sha256').update(String(plain)).digest('hex');
}

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(__dirname, 'data');
fs.mkdirSync(dataDir, { recursive: true });

const dbPath = path.join(dataDir, 'robrun.db');
export const db = new DatabaseSync(dbPath);

db.exec(`
  PRAGMA journal_mode = WAL;

  CREATE TABLE IF NOT EXISTS mods (
    id TEXT PRIMARY KEY,
    slug TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    tier TEXT NOT NULL,
    version TEXT NOT NULL,
    fps_delta TEXT NOT NULL,
    size_mb INTEGER NOT NULL,
    downloads INTEGER NOT NULL DEFAULT 0,
    cdn_url TEXT NOT NULL,
    preview_before TEXT NOT NULL,
    preview_after TEXT NOT NULL,
    thumbnail TEXT NOT NULL,
    desc_ru TEXT NOT NULL,
    desc_en TEXT NOT NULL,
    is_published INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS license_keys (
    id TEXT PRIMARY KEY,
    code TEXT NOT NULL UNIQUE,
    plan TEXT NOT NULL,
    status TEXT NOT NULL,
    bound_hwid TEXT,
    owner_name TEXT,
    expires_at TEXT,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    username TEXT NOT NULL UNIQUE,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    discord_tag TEXT NOT NULL,
    plan TEXT NOT NULL,
    hwid TEXT,
    status TEXT NOT NULL,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS orders (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    username TEXT NOT NULL,
    plan TEXT NOT NULL,
    amount_rub INTEGER NOT NULL,
    amount_usd REAL NOT NULL,
    status TEXT NOT NULL,
    payment_method TEXT NOT NULL,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS audit_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    actor TEXT NOT NULL,
    action TEXT NOT NULL,
    target TEXT NOT NULL,
    details TEXT NOT NULL,
    created_at TEXT NOT NULL
  );
`);

const existingMods = db.prepare('SELECT COUNT(*) as cnt FROM mods').get();
if (existingMods.cnt === 0) {
  const now = new Date().toISOString();
  const insertMod = db.prepare(`
    INSERT INTO mods (
      id, slug, title, category, tier, version, fps_delta, size_mb, downloads,
      cdn_url, preview_before, preview_after, thumbnail, desc_ru, desc_en,
      is_published, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const seedMods = [
    [
      'mod-noir-redux',
      'noir-harbor-redux',
      'Noir Harbor Redux',
      'redux',
      'PRO',
      'v2.4.1',
      '+18 FPS',
      1420,
      14280,
      'https://cdn.robrun.graphics/packs/noir-harbor-redux-v2.4.1.rrgp',
      './assets/generated/redux-before.png',
      './assets/generated/redux-after.png',
      './assets/noir/keyart-noir-harbor-heist.png',
      'Монохромно-нуарная переработка освещения Looty Bay, мокрый асфальт SSR и резкие отражения.',
      'High-contrast noir lighting overhaul for Looty Bay with wet asphalt SSR reflections.',
      1,
    ],
    [
      'mod-wireframe-clear',
      'wireframe-clean-engine',
      'Clean Mesh & Lighting v2',
      'redux',
      'PRO',
      'v2.4.0',
      '+26 FPS',
      980,
      9840,
      'https://cdn.robrun.graphics/packs/clean-mesh-v2.4.0.rrgp',
      './assets/generated/redux-before.png',
      './assets/noir/keyart-wireframe-to-noir-split.png',
      './assets/noir/keyart-wireframe-to-noir-split.png',
      'Облегчённая геометрия дальнего плана в паре с чётким контрастом текстур и теней.',
      'Optimized far-LOD geometry paired with crisp architectural shading and street contrast.',
      1,
    ],
    [
      'mod-fps-boost',
      'looty-crisp-fps',
      'Looty Crisp +45 FPS',
      'fps',
      'FREE',
      'v1.9.2',
      '+45 FPS',
      340,
      31520,
      'https://cdn.robrun.graphics/packs/looty-crisp-fps-v1.9.2.rrgp',
      './assets/generated/redux-before.png',
      './assets/noir/keyart-vertical-noir-alley.png',
      './assets/noir/keyart-vertical-noir-alley.png',
      'Отключение тяжёлого дыма и частиц мусора, AMD CAS резкость и ровный фреймтайм в замесах.',
      'Strips heavy volumetric fog & debris, injects AMD CAS sharpening & stabilizes frame times.',
      1,
    ],
    [
      'mod-tactical-hud',
      'vortex-minimal-hud',
      'Carbon Tactical HUD + Optics',
      'hud',
      'FREE',
      'v3.1.0',
      '+8 FPS',
      64,
      22140,
      'https://cdn.robrun.graphics/packs/carbon-hud-v3.1.0.rrgp',
      './assets/generated/redux-before.png',
      './assets/noir/keyart-tactical-optics-macro.png',
      './assets/noir/keyart-tactical-optics-macro.png',
      'Строгий монохромный HUD без визуального шума и 40 статичных прицелов для точной стрельбы.',
      'Zero-clutter monochrome tactical HUD paired with 40 static competitive reticles.',
      1,
    ],
    [
      'mod-weapons-chrome',
      'gunmetal-weapon-pack',
      'Gunmetal & Carbon Weapons',
      'weapons',
      'PRO',
      'v1.4.0',
      '+0 FPS',
      510,
      6410,
      'https://cdn.robrun.graphics/packs/gunmetal-weapons-v1.4.0.rrgp',
      './assets/generated/redux-before.png',
      './assets/noir/keyart-chrome-stealth-emblem.png',
      './assets/noir/keyart-tactical-optics-macro.png',
      'Реплейсеры оружия в матовом карбоне и шлифованном титане + чистые коллиматорные сетки.',
      'Matte carbon & brushed titanium firearm textures with razor-thin optic reticles.',
      1,
    ],
    [
      'mod-draft-night',
      'syndicate-audio-draft',
      'Syndicate Tactical Audio (Draft)',
      'weapons',
      'PRO',
      'v0.9.0-beta',
      '+2 FPS',
      210,
      120,
      'https://cdn.robrun.graphics/packs/audio-beta.rrgp',
      './assets/generated/redux-before.png',
      './assets/noir/keyart-noir-harbor-heist.png',
      './assets/noir/keyart-chrome-stealth-emblem.png',
      'Черновик звукового пака (скрыт от публичного каталога до релиза).',
      'Draft audio overhaul hidden from public storefront until QA sign-off.',
      0,
    ],
  ];

  for (const row of seedMods) {
    insertMod.run(...row, now, now);
  }

  const insertUser = db.prepare(`
    INSERT INTO users (id, username, email, password_hash, discord_tag, plan, hwid, status, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const demoHash = hashPassword('robrun2026');
  insertUser.run('usr-1', 'waykegoat', 'raggyprod@gmail.com', demoHash, 'waykegoat#0001', 'LIFETIME', 'HWID-88A1-4F9C-002E', 'ACTIVE', now);
  insertUser.run('usr-2', 'GhostRunner', 'ghost@robrun.gg', demoHash, 'ghostrunner', 'PRO', 'HWID-39B2-77D1-9A10', 'ACTIVE', now);
  insertUser.run('usr-3', 'KefirRaider', 'raider@mail.ru', demoHash, 'raider_bay', 'FREE', null, 'ACTIVE', now);
  insertUser.run('usr-4', 'CheaterBanTest', 'banned@test.io', demoHash, 'spammer_99', 'FREE', 'HWID-DEAD-BEEF-0001', 'BANNED', now);

  const insertKey = db.prepare(`
    INSERT INTO license_keys (id, code, plan, status, bound_hwid, owner_name, expires_at, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);
  insertKey.run('key-1', 'RRG-LIFE-9941-APEX', 'SYNDICATE_LIFETIME', 'ACTIVE', 'HWID-88A1-4F9C-002E', 'waykegoat', null, now);
  insertKey.run('key-2', 'RRG-PRO-7720-NOIR', 'PRO_MONTH', 'ACTIVE', 'HWID-39B2-77D1-9A10', 'GhostRunner', '2026-12-29T12:00:00.000Z', now);
  insertKey.run('key-3', 'RRG-PRO-2026-DEMO', 'PRO_MONTH', 'UNUSED', null, null, null, now);
  insertKey.run('key-4', 'RRG-PRO-0000-TEST', 'PRO_MONTH', 'REVOKED', 'HWID-DEAD-BEEF-0001', 'CheaterBanTest', null, now);

  const insertOrder = db.prepare(`
    INSERT INTO orders (id, user_id, username, plan, amount_rub, amount_usd, status, payment_method, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  insertOrder.run('ORD-1041', 'usr-1', 'waykegoat', 'SYNDICATE_LIFETIME', 1490, 19.99, 'PAID', 'SBP / Card', now);
  insertOrder.run('ORD-1042', 'usr-2', 'GhostRunner', 'PRO_MONTH', 349, 4.99, 'PAID', 'Stripe / Visa', now);
  insertOrder.run('ORD-1043', 'usr-3', 'KefirRaider', 'PRO_MONTH', 349, 4.99, 'PAID', 'Crypto USDT', now);

  const insertLog = db.prepare(`
    INSERT INTO audit_logs (actor, action, target, details, created_at)
    VALUES (?, ?, ?, ?, ?)
  `);
  insertLog.run('system', 'INIT_DB', 'robrun.db', 'Seeded initial commercial catalog, keys, users & orders', now);
}

export function writeAudit(actor, action, target, details) {
  db.prepare(`
    INSERT INTO audit_logs (actor, action, target, details, created_at)
    VALUES (?, ?, ?, ?, ?)
  `).run(actor, action, target, details, new Date().toISOString());
}
