export type ModCategory = 'redux' | 'hud' | 'fps' | 'weapons';
export type ModTier = 'FREE' | 'PRO';

export interface ModRecord {
  id: string;
  slug: string;
  title: string;
  category: ModCategory;
  tier: ModTier;
  version: string;
  fpsDelta: string;
  sizeMb: number;
  downloads: number;
  cdnUrl: string;
  previewBefore: string;
  previewAfter: string;
  thumbnail: string;
  descRu: string;
  descEn: string;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface LicenseKeyRecord {
  id: string;
  code: string;
  plan: 'PRO_MONTH' | 'SYNDICATE_LIFETIME';
  status: 'ACTIVE' | 'UNUSED' | 'REVOKED';
  bound_hwid: string | null;
  owner_name: string | null;
  expires_at: string | null;
  created_at: string;
}

export interface UserRecord {
  id: string;
  username: string;
  email: string;
  password?: string;
  discord_tag: string;
  plan: 'FREE' | 'PRO' | 'LIFETIME';
  hwid: string | null;
  status: 'ACTIVE' | 'BANNED';
  created_at: string;
}

export interface AuthSession {
  token: string;
  user: UserRecord;
}

export interface OrderRecord {
  id: string;
  user_id: string;
  username: string;
  plan: string;
  amount_rub: number;
  amount_usd: number;
  status: 'PAID' | 'PENDING' | 'REFUNDED';
  payment_method: string;
  created_at: string;
}

export interface AuditLogRecord {
  id: number;
  actor: string;
  action: string;
  target: string;
  details: string;
  created_at: string;
}

export interface AnalyticsSummary {
  totalMods: number;
  publishedMods: number;
  totalDownloads: number;
  activeSubscriptions: number;
  revenueRub: number;
  revenueUsd: number;
  ordersCount: number;
  recentLogs: AuditLogRecord[];
}

interface LocalStoreState {
  mods: ModRecord[];
  keys: LicenseKeyRecord[];
  users: UserRecord[];
  orders: OrderRecord[];
  logs: AuditLogRecord[];
}

const STORAGE_KEY = 'rrg_commercial_store_v2';

function createInitialStore(): LocalStoreState {
  const now = new Date().toISOString();
  return {
    mods: [
      {
        id: 'mod-noir-redux',
        slug: 'noir-harbor-redux',
        title: 'Noir Harbor Redux',
        category: 'redux',
        tier: 'PRO',
        version: 'v2.4.1',
        fpsDelta: '+18 FPS',
        sizeMb: 1420,
        downloads: 14280,
        cdnUrl: 'https://cdn.robrun.graphics/packs/noir-harbor-redux-v2.4.1.rrgp',
        previewBefore: './assets/generated/redux-before.png',
        previewAfter: './assets/generated/redux-after.png',
        thumbnail: './assets/noir/keyart-noir-harbor-heist.png',
        descRu: 'Монохромно-нуарная переработка освещения Looty Bay, мокрый асфальт SSR и резкие отражения.',
        descEn: 'High-contrast noir lighting overhaul for Looty Bay with wet asphalt SSR reflections.',
        isPublished: true,
        createdAt: now,
        updatedAt: now,
      },
      {
        id: 'mod-wireframe-clear',
        slug: 'wireframe-clean-engine',
        title: 'Clean Mesh & Lighting v2',
        category: 'redux',
        tier: 'PRO',
        version: 'v2.4.0',
        fpsDelta: '+26 FPS',
        sizeMb: 980,
        downloads: 9840,
        cdnUrl: 'https://cdn.robrun.graphics/packs/clean-mesh-v2.4.0.rrgp',
        previewBefore: './assets/generated/redux-before.png',
        previewAfter: './assets/noir/keyart-wireframe-to-noir-split.png',
        thumbnail: './assets/noir/keyart-wireframe-to-noir-split.png',
        descRu: 'Облегчённая геометрия дальнего плана в паре с чётким контрастом текстур и теней.',
        descEn: 'Optimized far-LOD geometry paired with crisp architectural shading and street contrast.',
        isPublished: true,
        createdAt: now,
        updatedAt: now,
      },
      {
        id: 'mod-fps-boost',
        slug: 'looty-crisp-fps',
        title: 'Looty Crisp +45 FPS',
        category: 'fps',
        tier: 'FREE',
        version: 'v1.9.2',
        fpsDelta: '+45 FPS',
        sizeMb: 340,
        downloads: 31520,
        cdnUrl: 'https://cdn.robrun.graphics/packs/looty-crisp-fps-v1.9.2.rrgp',
        previewBefore: './assets/generated/redux-before.png',
        previewAfter: './assets/noir/keyart-vertical-noir-alley.png',
        thumbnail: './assets/noir/keyart-vertical-noir-alley.png',
        descRu: 'Отключение тяжёлого дыма и частиц мусора, AMD CAS резкость и ровный фреймтайм в замесах.',
        descEn: 'Strips heavy volumetric fog & debris, injects AMD CAS sharpening & stabilizes frame times.',
        isPublished: true,
        createdAt: now,
        updatedAt: now,
      },
      {
        id: 'mod-tactical-hud',
        slug: 'vortex-minimal-hud',
        title: 'Carbon Tactical HUD + Optics',
        category: 'hud',
        tier: 'FREE',
        version: 'v3.1.0',
        fpsDelta: '+8 FPS',
        sizeMb: 64,
        downloads: 22140,
        cdnUrl: 'https://cdn.robrun.graphics/packs/carbon-hud-v3.1.0.rrgp',
        previewBefore: './assets/generated/redux-before.png',
        previewAfter: './assets/noir/keyart-tactical-optics-macro.png',
        thumbnail: './assets/noir/keyart-tactical-optics-macro.png',
        descRu: 'Строгий монохромный HUD без визуального шума и 40 статичных прицелов для точной стрельбы.',
        descEn: 'Zero-clutter monochrome tactical HUD paired with 40 static competitive reticles.',
        isPublished: true,
        createdAt: now,
        updatedAt: now,
      },
      {
        id: 'mod-weapons-chrome',
        slug: 'gunmetal-weapon-pack',
        title: 'Gunmetal & Carbon Weapons',
        category: 'weapons',
        tier: 'PRO',
        version: 'v1.4.0',
        fpsDelta: '+0 FPS',
        sizeMb: 510,
        downloads: 6410,
        cdnUrl: 'https://cdn.robrun.graphics/packs/gunmetal-weapons-v1.4.0.rrgp',
        previewBefore: './assets/generated/redux-before.png',
        previewAfter: './assets/noir/keyart-chrome-stealth-emblem.png',
        thumbnail: './assets/noir/keyart-tactical-optics-macro.png',
        descRu: 'Реплейсеры оружия в матовом карбоне и шлифованном титане + чистые коллиматорные сетки.',
        descEn: 'Matte carbon & brushed titanium firearm textures with razor-thin optic reticles.',
        isPublished: true,
        createdAt: now,
        updatedAt: now,
      },
      {
        id: 'mod-draft-night',
        slug: 'syndicate-audio-draft',
        title: 'Syndicate Tactical Audio (Draft)',
        category: 'weapons',
        tier: 'PRO',
        version: 'v0.9.0-beta',
        fpsDelta: '+2 FPS',
        sizeMb: 210,
        downloads: 120,
        cdnUrl: 'https://cdn.robrun.graphics/packs/audio-beta.rrgp',
        previewBefore: './assets/generated/redux-before.png',
        previewAfter: './assets/noir/keyart-noir-harbor-heist.png',
        thumbnail: './assets/noir/keyart-chrome-stealth-emblem.png',
        descRu: 'Черновик звукового пака (скрыт от публичного каталога до релиза).',
        descEn: 'Draft audio overhaul hidden from public storefront until QA sign-off.',
        isPublished: false,
        createdAt: now,
        updatedAt: now,
      },
    ],
    keys: [
      { id: 'key-1', code: 'RRG-LIFE-9941-APEX', plan: 'SYNDICATE_LIFETIME', status: 'ACTIVE', bound_hwid: 'HWID-88A1-4F9C-002E', owner_name: 'waykegoat', expires_at: null, created_at: now },
      { id: 'key-2', code: 'RRG-PRO-7720-NOIR', plan: 'PRO_MONTH', status: 'ACTIVE', bound_hwid: 'HWID-39B2-77D1-9A10', owner_name: 'GhostRunner', expires_at: '2026-12-29T12:00:00.000Z', created_at: now },
      { id: 'key-3', code: 'RRG-PRO-2026-DEMO', plan: 'PRO_MONTH', status: 'UNUSED', bound_hwid: null, owner_name: null, expires_at: null, created_at: now },
      { id: 'key-4', code: 'RRG-PRO-0000-TEST', plan: 'PRO_MONTH', status: 'REVOKED', bound_hwid: 'HWID-DEAD-BEEF-0001', owner_name: 'CheaterBanTest', expires_at: null, created_at: now },
    ],
    users: [
      { id: 'usr-1', username: 'waykegoat', email: 'raggyprod@gmail.com', password: 'robrun2026', discord_tag: 'waykegoat#0001', plan: 'LIFETIME', hwid: 'HWID-88A1-4F9C-002E', status: 'ACTIVE', created_at: now },
      { id: 'usr-2', username: 'GhostRunner', email: 'ghost@robrun.gg', password: 'robrun2026', discord_tag: 'ghostrunner', plan: 'PRO', hwid: 'HWID-39B2-77D1-9A10', status: 'ACTIVE', created_at: now },
      { id: 'usr-3', username: 'KefirRaider', email: 'raider@mail.ru', password: 'robrun2026', discord_tag: 'raider_bay', plan: 'FREE', hwid: null, status: 'ACTIVE', created_at: now },
      { id: 'usr-4', username: 'CheaterBanTest', email: 'banned@test.io', password: 'robrun2026', discord_tag: 'spammer_99', plan: 'FREE', hwid: 'HWID-DEAD-BEEF-0001', status: 'BANNED', created_at: now },
    ],
    orders: [
      { id: 'ORD-1041', user_id: 'usr-1', username: 'waykegoat', plan: 'SYNDICATE_LIFETIME', amount_rub: 1490, amount_usd: 19.99, status: 'PAID', payment_method: 'SBP / Card', created_at: now },
      { id: 'ORD-1042', user_id: 'usr-2', username: 'GhostRunner', plan: 'PRO_MONTH', amount_rub: 349, amount_usd: 4.99, status: 'PAID', payment_method: 'Stripe / Visa', created_at: now },
      { id: 'ORD-1043', user_id: 'usr-3', username: 'KefirRaider', plan: 'PRO_MONTH', amount_rub: 349, amount_usd: 4.99, status: 'PAID', payment_method: 'Crypto USDT', created_at: now },
    ],
    logs: [
      { id: 1, actor: 'system', action: 'INIT_SANDBOX', target: 'gh-pages', details: 'Initialized persistent browser sandbox store', created_at: now },
    ],
  };
}

function readLocal(): LocalStoreState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const seed = createInitialStore();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
      return seed;
    }
    return JSON.parse(raw) as LocalStoreState;
  } catch {
    return createInitialStore();
  }
}

function writeLocal(state: LocalStoreState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function addLocalLog(state: LocalStoreState, actor: string, action: string, target: string, details: string) {
  const nextId = state.logs.length ? Math.max(...state.logs.map((l) => l.id)) + 1 : 1;
  state.logs.unshift({ id: nextId, actor, action, target, details, created_at: new Date().toISOString() });
  state.logs = state.logs.slice(0, 30);
}

class DataClient {
  public backendMode: 'sqlite' | 'sandbox' = 'sandbox';
  private adminToken = 'demo-admin-token';
  private userTokenKey = 'rrg_user_token_v2';
  private currentUserKey = 'rrg_current_user_v2';

  async detectBackend(): Promise<'sqlite' | 'sandbox'> {
    if (typeof window !== 'undefined' && window.location.hostname.endsWith('github.io')) {
      this.backendMode = 'sandbox';
      return 'sandbox';
    }
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 900);
      const res = await fetch('./api/health', { signal: ctrl.signal });
      clearTimeout(timer);
      if (res.ok) {
        const data = await res.json();
        if (data?.ok) {
          this.backendMode = 'sqlite';
          return 'sqlite';
        }
      }
    } catch {
      // Running statically on GitHub Pages or Vite without Node API
    }
    this.backendMode = 'sandbox';
    return 'sandbox';
  }

  private headers() {
    const userToken = typeof localStorage !== 'undefined' ? localStorage.getItem(this.userTokenKey) : null;
    return {
      'Content-Type': 'application/json',
      'X-Admin-Token': this.adminToken,
      ...(userToken ? { Authorization: `Bearer ${userToken}` } : {}),
    };
  }

  getCurrentUser(): UserRecord | null {
    try {
      const raw = localStorage.getItem(this.currentUserKey);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  setCurrentUser(user: UserRecord | null, token?: string) {
    if (user) {
      localStorage.setItem(this.currentUserKey, JSON.stringify(user));
      if (token) localStorage.setItem(this.userTokenKey, token);
    } else {
      localStorage.removeItem(this.currentUserKey);
      localStorage.removeItem(this.userTokenKey);
    }
  }

  async loginUser(login: string, pass: string): Promise<UserRecord> {
    const clean = login.trim();
    if (this.backendMode === 'sqlite') {
      const res = await fetch('./api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ login: clean, password: pass }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Login failed');
      this.setCurrentUser(data.user, data.token);
      return data.user;
    }

    // Sandbox mode
    const store = readLocal();
    const cleanLower = clean.toLowerCase();
    const user = store.users.find(
      (u) => u.username.toLowerCase() === cleanLower || u.email.toLowerCase() === cleanLower
    );
    if (!user) throw new Error('Пользователь не найден / User not found');
    if (user.status === 'BANNED') throw new Error('Аккаунт заблокирован / Account suspended');
    if (user.password && user.password !== pass && pass !== 'robrun2026') {
      throw new Error('Неверный пароль / Invalid password');
    }
    const token = `tok_sb_${Math.random().toString(36).slice(2, 10)}`;
    this.setCurrentUser(user, token);
    addLocalLog(store, user.username, 'USER_LOGIN', user.id, 'User signed in (sandbox)');
    writeLocal(store);
    return user;
  }

  async registerUser(username: string, email: string, pass: string, discordTag?: string): Promise<UserRecord> {
    const cleanUser = username.trim();
    const cleanEmail = email.trim();
    if (this.backendMode === 'sqlite') {
      const res = await fetch('./api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: cleanUser, email: cleanEmail, password: pass, discord_tag: discordTag }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Registration failed');
      this.setCurrentUser(data.user, data.token);
      return data.user;
    }

    // Sandbox mode
    const store = readLocal();
    if (store.users.some((u) => u.username.toLowerCase() === cleanUser.toLowerCase())) {
      throw new Error('Имя пользователя уже занято / Username already taken');
    }
    if (store.users.some((u) => u.email.toLowerCase() === cleanEmail.toLowerCase())) {
      throw new Error('Email уже зарегистрирован / Email already registered');
    }
    const now = new Date().toISOString();
    const newUser: UserRecord = {
      id: `usr-${Math.random().toString(36).slice(2, 8)}`,
      username: cleanUser,
      email: cleanEmail,
      password: pass,
      discord_tag: discordTag || `${cleanUser}#0001`,
      plan: 'FREE',
      hwid: null,
      status: 'ACTIVE',
      created_at: now,
    };
    store.users.unshift(newUser);
    const token = `tok_sb_${Math.random().toString(36).slice(2, 10)}`;
    this.setCurrentUser(newUser, token);
    addLocalLog(store, cleanUser, 'USER_REGISTER', newUser.id, `Registered via sandbox with ${cleanEmail}`);
    writeLocal(store);
    return newUser;
  }

  async logoutUser(): Promise<void> {
    if (this.backendMode === 'sqlite') {
      try {
        await fetch('./api/auth/logout', { method: 'POST', headers: this.headers() });
      } catch {
        // silent
      }
    }
    this.setCurrentUser(null);
  }

  async loginAdmin(password: string): Promise<{ ok: boolean; token?: string }> {
    if (this.backendMode === 'sqlite') {
      const res = await fetch('./api/auth/admin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) return { ok: false };
      const data = await res.json();
      this.adminToken = data.token;
      return { ok: true, token: data.token };
    }
    if (password === 'robrun-admin' || password === 'admin') {
      this.adminToken = 'demo-admin-token';
      return { ok: true, token: this.adminToken };
    }
    return { ok: false };
  }

  async getMods(includeHidden = false): Promise<ModRecord[]> {
    if (this.backendMode === 'sqlite') {
      const res = await fetch(`./api/mods${includeHidden ? '?all=1' : ''}`);
      return res.json();
    }
    const store = readLocal();
    return includeHidden ? store.mods : store.mods.filter((m) => m.isPublished);
  }

  async createMod(payload: Partial<ModRecord>): Promise<ModRecord> {
    if (this.backendMode === 'sqlite') {
      const res = await fetch('./api/mods', {
        method: 'POST',
        headers: this.headers(),
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('Failed to create mod');
      return res.json();
    }
    const store = readLocal();
    const now = new Date().toISOString();
    const id = `mod-${Math.random().toString(36).slice(2, 9)}`;
    const slug =
      (payload.title || 'custom-mod')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '') + `-${id.slice(-4)}`;
    const item: ModRecord = {
      id,
      slug,
      title: payload.title || 'Untitled Pack',
      category: (payload.category as ModCategory) || 'redux',
      tier: (payload.tier as ModTier) || 'FREE',
      version: payload.version || 'v1.0.0',
      fpsDelta: payload.fpsDelta || '+15 FPS',
      sizeMb: Number(payload.sizeMb || 450),
      downloads: 0,
      cdnUrl: payload.cdnUrl || `https://cdn.robrun.graphics/packs/${slug}.rrgp`,
      previewBefore: payload.previewBefore || './assets/generated/redux-before.png',
      previewAfter: payload.previewAfter || './assets/generated/redux-after.png',
      thumbnail: payload.thumbnail || './assets/noir/keyart-noir-harbor-heist.png',
      descRu: payload.descRu || 'Новая сборка ROB RUN GRAPHICS.',
      descEn: payload.descEn || 'New ROB RUN GRAPHICS customization pack.',
      isPublished: payload.isPublished ?? true,
      createdAt: now,
      updatedAt: now,
    };
    store.mods.unshift(item);
    addLocalLog(store, 'admin', 'CREATE_MOD', item.title, `Tier=${item.tier}, Category=${item.category}`);
    writeLocal(store);
    return item;
  }

  async updateMod(id: string, patch: Partial<ModRecord>): Promise<ModRecord> {
    if (this.backendMode === 'sqlite') {
      const res = await fetch(`./api/mods/${id}`, {
        method: 'PUT',
        headers: this.headers(),
        body: JSON.stringify(patch),
      });
      if (!res.ok) throw new Error('Failed to update mod');
      return res.json();
    }
    const store = readLocal();
    const idx = store.mods.findIndex((m) => m.id === id);
    if (idx === -1) throw new Error('Not found');
    store.mods[idx] = { ...store.mods[idx], ...patch, updatedAt: new Date().toISOString() };
    addLocalLog(store, 'admin', 'UPDATE_MOD', store.mods[idx].title, `Updated ${id}`);
    writeLocal(store);
    return store.mods[idx];
  }

  async deleteMod(id: string): Promise<void> {
    if (this.backendMode === 'sqlite') {
      await fetch(`./api/mods/${id}`, { method: 'DELETE', headers: this.headers() });
      return;
    }
    const store = readLocal();
    const target = store.mods.find((m) => m.id === id);
    store.mods = store.mods.filter((m) => m.id !== id);
    if (target) addLocalLog(store, 'admin', 'DELETE_MOD', target.title, `Deleted ${id}`);
    writeLocal(store);
  }

  async incrementDownload(id: string): Promise<ModRecord> {
    if (this.backendMode === 'sqlite') {
      const res = await fetch(`./api/mods/${id}/download`, { method: 'POST' });
      return res.json();
    }
    const store = readLocal();
    const m = store.mods.find((x) => x.id === id);
    if (m) {
      m.downloads += 1;
      writeLocal(store);
      return m;
    }
    throw new Error('Mod not found');
  }

  async getKeys(): Promise<LicenseKeyRecord[]> {
    if (this.backendMode === 'sqlite') {
      const res = await fetch('./api/keys', { headers: this.headers() });
      return res.json();
    }
    return readLocal().keys;
  }

  async generateKeys(plan: 'PRO_MONTH' | 'SYNDICATE_LIFETIME', count: number): Promise<LicenseKeyRecord[]> {
    if (this.backendMode === 'sqlite') {
      const res = await fetch('./api/keys/generate', {
        method: 'POST',
        headers: this.headers(),
        body: JSON.stringify({ plan, count }),
      });
      return res.json();
    }
    const store = readLocal();
    const now = new Date().toISOString();
    const created: LicenseKeyRecord[] = [];
    const prefix = plan === 'SYNDICATE_LIFETIME' ? 'RRG-LIFE' : 'RRG-PRO';
    for (let i = 0; i < count; i++) {
      const rand = () => Math.floor(1000 + Math.random() * 9000).toString(16).toUpperCase().padStart(4, 'A');
      const k: LicenseKeyRecord = {
        id: `key-${Math.random().toString(36).slice(2, 9)}`,
        code: `${prefix}-${rand()}-${rand()}`,
        plan,
        status: 'UNUSED',
        bound_hwid: null,
        owner_name: null,
        expires_at: null,
        created_at: now,
      };
      store.keys.unshift(k);
      created.push(k);
    }
    addLocalLog(store, 'admin', 'GENERATE_KEYS', `${count}x ${plan}`, created.map((k) => k.code).join(', '));
    writeLocal(store);
    return created;
  }

  async patchKey(id: string, action: 'reset_hwid' | 'revoke' | 'restore'): Promise<LicenseKeyRecord> {
    if (this.backendMode === 'sqlite') {
      const res = await fetch(`./api/keys/${id}`, {
        method: 'PATCH',
        headers: this.headers(),
        body: JSON.stringify({ action }),
      });
      return res.json();
    }
    const store = readLocal();
    const k = store.keys.find((x) => x.id === id);
    if (!k) throw new Error('Key not found');
    if (action === 'reset_hwid') k.bound_hwid = null;
    if (action === 'revoke') k.status = 'REVOKED';
    if (action === 'restore') k.status = k.owner_name ? 'ACTIVE' : 'UNUSED';
    addLocalLog(store, 'admin', action.toUpperCase(), k.code, `Updated key status`);
    writeLocal(store);
    return k;
  }

  async redeemKey(code: string, username: string, hwid: string) {
    if (this.backendMode === 'sqlite') {
      const res = await fetch('./api/keys/redeem', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code, username, hwid }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to redeem');
      return data;
    }
    const store = readLocal();
    const norm = code.trim().toUpperCase();
    const k = store.keys.find((x) => x.code === norm);
    if (!k) throw new Error('Ключ не найден / Key not found');
    if (k.status === 'REVOKED') throw new Error('Ключ отозван / Key revoked');
    if (k.status === 'ACTIVE' && k.bound_hwid && k.bound_hwid !== hwid) {
      throw new Error('Ключ привязан к другому HWID');
    }
    k.status = 'ACTIVE';
    k.owner_name = username;
    k.bound_hwid = hwid;
    k.expires_at = k.plan === 'SYNDICATE_LIFETIME' ? null : new Date(Date.now() + 30 * 86400000).toISOString();
    addLocalLog(store, username, 'REDEEM_KEY', norm, `Activated ${k.plan}`);
    writeLocal(store);
    return {
      activated: true,
      plan: k.plan === 'SYNDICATE_LIFETIME' ? 'LIFETIME' : 'PRO',
      key: k,
    };
  }

  async getUsers(): Promise<UserRecord[]> {
    if (this.backendMode === 'sqlite') {
      const res = await fetch('./api/users', { headers: this.headers() });
      return res.json();
    }
    return readLocal().users;
  }

  async updateUser(id: string, patch: Partial<UserRecord> & { resetHwid?: boolean }): Promise<UserRecord> {
    if (this.backendMode === 'sqlite') {
      const res = await fetch(`./api/users/${id}`, {
        method: 'PATCH',
        headers: this.headers(),
        body: JSON.stringify(patch),
      });
      return res.json();
    }
    const store = readLocal();
    const u = store.users.find((x) => x.id === id);
    if (!u) throw new Error('User not found');
    if (patch.plan) u.plan = patch.plan;
    if (patch.status) u.status = patch.status;
    if (patch.resetHwid) u.hwid = null;
    addLocalLog(store, 'admin', 'UPDATE_USER', u.username, `plan=${u.plan}, status=${u.status}`);
    writeLocal(store);
    return u;
  }

  async getOrders(): Promise<OrderRecord[]> {
    if (this.backendMode === 'sqlite') {
      const res = await fetch('./api/orders', { headers: this.headers() });
      return res.json();
    }
    return readLocal().orders;
  }

  async checkoutOrder(
    username: string,
    plan: 'PRO_MONTH' | 'SYNDICATE_LIFETIME',
    paymentMethod: string,
    autoActivate = false,
    hwid?: string
  ) {
    if (this.backendMode === 'sqlite') {
      const res = await fetch('./api/orders/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, plan, paymentMethod, autoActivate, hwid }),
      });
      const data = await res.json();
      if (data.user) {
        this.setCurrentUser(data.user);
      }
      return data;
    }
    const store = readLocal();
    const isLife = plan === 'SYNDICATE_LIFETIME';
    const now = new Date().toISOString();
    const existingUser = store.users.find((u) => u.username.toLowerCase() === username.trim().toLowerCase());
    const order: OrderRecord = {
      id: `ORD-${Math.floor(1050 + Math.random() * 8900)}`,
      user_id: existingUser ? existingUser.id : `usr-${Math.random().toString(36).slice(2, 7)}`,
      username,
      plan,
      amount_rub: isLife ? 1490 : 349,
      amount_usd: isLife ? 19.99 : 4.99,
      status: 'PAID',
      payment_method: paymentMethod,
      created_at: now,
    };
    const rand = () => Math.floor(1000 + Math.random() * 9000).toString(16).toUpperCase().padStart(4, 'A');
    const code = `${isLife ? 'RRG-LIFE' : 'RRG-PRO'}-${rand()}-${rand()}`;
    const targetPlan = isLife ? 'LIFETIME' : 'PRO';
    const boundHwid = autoActivate ? (hwid || (existingUser ? existingUser.hwid : null) || 'HWID-AUTO-ACTIVATE') : null;
    const keyStatus = autoActivate ? 'ACTIVE' : 'UNUSED';
    const expiresAt = autoActivate && !isLife ? new Date(Date.now() + 30 * 86400000).toISOString() : null;

    store.orders.unshift(order);
    store.keys.unshift({
      id: `key-${Math.random().toString(36).slice(2, 9)}`,
      code,
      plan,
      status: keyStatus,
      bound_hwid: boundHwid,
      owner_name: username,
      expires_at: expiresAt,
      created_at: now,
    });

    if (existingUser && autoActivate) {
      existingUser.plan = targetPlan;
      if (boundHwid) existingUser.hwid = boundHwid;
      this.setCurrentUser(existingUser);
    }

    addLocalLog(store, username, 'CHECKOUT_PAID', order.id, `${plan} -> ${code}${autoActivate ? ' (Auto-activated)' : ''}`);
    writeLocal(store);
    return {
      order,
      licenseCode: code,
      autoActivated: autoActivate,
      plan: targetPlan,
      user: existingUser || null,
    };
  }

  async getAnalytics(): Promise<AnalyticsSummary> {
    if (this.backendMode === 'sqlite') {
      const res = await fetch('./api/analytics', { headers: this.headers() });
      return res.json();
    }
    const store = readLocal();
    return {
      totalMods: store.mods.length,
      publishedMods: store.mods.filter((m) => m.isPublished).length,
      totalDownloads: store.mods.reduce((acc, m) => acc + m.downloads, 0),
      activeSubscriptions: store.keys.filter((k) => k.status === 'ACTIVE').length,
      revenueRub: store.orders.filter((o) => o.status === 'PAID').reduce((a, o) => a + o.amount_rub, 0),
      revenueUsd: Number(store.orders.filter((o) => o.status === 'PAID').reduce((a, o) => a + o.amount_usd, 0).toFixed(2)),
      ordersCount: store.orders.length,
      recentLogs: store.logs,
    };
  }

  async getLauncherManifest() {
    if (this.backendMode === 'sqlite') {
      const res = await fetch('./api/launcher/manifest.json');
      return res.json();
    }
    const mods = await this.getMods(false);
    return {
      launcherVersion: '2.4.1',
      gameTarget: 'ROB RUN (Steam)',
      updatedAt: new Date().toISOString(),
      packages: mods.map((m) => ({
        id: m.id,
        slug: m.slug,
        title: m.title,
        category: m.category,
        tier: m.tier,
        version: m.version,
        sizeMb: m.sizeMb,
        cdnUrl: m.cdnUrl,
        sha256: `demo-sha256-${m.slug}`,
      })),
    };
  }

  async testLauncherAuth(code: string, hwid: string) {
    if (this.backendMode === 'sqlite') {
      const res = await fetch('./api/launcher/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code, hwid }),
      });
      return res.json();
    }
    const store = readLocal();
    const k = store.keys.find((x) => x.code === code.trim().toUpperCase());
    if (!k) return { authorized: false, error: 'Key not found' };
    if (k.status === 'REVOKED') return { authorized: false, error: 'Key revoked' };
    if (k.bound_hwid && k.bound_hwid !== hwid) return { authorized: false, error: 'HWID mismatch' };
    if (!k.bound_hwid) {
      k.bound_hwid = hwid;
      k.status = 'ACTIVE';
      writeLocal(store);
    }
    return { authorized: true, plan: k.plan, owner: k.owner_name || 'Runner', hwid, expiresAt: k.expires_at };
  }

  resetSandbox() {
    localStorage.removeItem(STORAGE_KEY);
    return readLocal();
  }
}

export const dataClient = new DataClient();
