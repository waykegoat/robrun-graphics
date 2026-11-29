import React, { useEffect, useState } from 'react';
import {
  Activity,
  BarChart3,
  Check,
  Copy,
  Database,
  Edit3,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  Plus,
  RefreshCw,
  RotateCcw,
  ShieldAlert,
  Terminal,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { Lang } from '../i18n';
import {
  AnalyticsSummary,
  dataClient,
  LicenseKeyRecord,
  ModCategory,
  ModRecord,
  ModTier,
  OrderRecord,
  UserRecord,
} from '../services/dataClient';
import { copyText } from '../utils/exportHelpers';

interface AdminConsoleViewProps {
  lang: Lang;
  onPublicDataChanged: () => void;
  onNotify: (msg: string) => void;
}

type AdminTab = 'overview' | 'mods' | 'keys' | 'users' | 'launcher';

const THUMB_PRESETS = [
  { label: 'Noir Harbor Heist', path: './assets/noir/keyart-noir-harbor-heist.png' },
  { label: 'Wireframe -> Noir Split', path: './assets/noir/keyart-wireframe-to-noir-split.png' },
  { label: 'Tactical Optics Macro', path: './assets/noir/keyart-tactical-optics-macro.png' },
  { label: 'Vertical Noir Alley', path: './assets/noir/keyart-vertical-noir-alley.png' },
  { label: 'Chrome Shield Emblem', path: './assets/noir/keyart-chrome-stealth-emblem.png' },
];

export const AdminConsoleView: React.FC<AdminConsoleViewProps> = ({
  lang,
  onPublicDataChanged,
  onNotify,
}) => {
  const [authed, setAuthed] = useState(true);
  const [password, setPassword] = useState('robrun-admin');
  const [tab, setTab] = useState<AdminTab>('mods');
  const [analytics, setAnalytics] = useState<AnalyticsSummary | null>(null);
  const [mods, setMods] = useState<ModRecord[]>([]);
  const [keys, setKeys] = useState<LicenseKeyRecord[]>([]);
  const [users, setUsers] = useState<UserRecord[]>([]);
  const [orders, setOrders] = useState<OrderRecord[]>([]);

  // Mod Form Modal
  const [editingMod, setEditingMod] = useState<Partial<ModRecord> | null>(null);
  const [isNewMod, setIsNewMod] = useState(false);

  // Key Gen
  const [genPlan, setGenPlan] = useState<'PRO_MONTH' | 'SYNDICATE_LIFETIME'>('PRO_MONTH');
  const [genCount, setGenCount] = useState(3);

  // Launcher Test
  const [testCode, setTestCode] = useState('RRG-PRO-2026-DEMO');
  const [testHwid, setTestHwid] = useState('HWID-TEST-9001');
  const [testResp, setTestResp] = useState<string>('');

  const loadAll = async () => {
    const [an, md, ky, us, or] = await Promise.all([
      dataClient.getAnalytics(),
      dataClient.getMods(true),
      dataClient.getKeys(),
      dataClient.getUsers(),
      dataClient.getOrders(),
    ]);
    setAnalytics(an);
    setMods(md);
    setKeys(ky);
    setUsers(us);
    setOrders(or);
  };

  useEffect(() => {
    if (authed) loadAll();
  }, [authed]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await dataClient.loginAdmin(password);
    if (res.ok) {
      setAuthed(true);
      onNotify(lang === 'ru' ? 'Вход в админ-панель выполнен' : 'Admin authenticated');
    } else {
      onNotify(lang === 'ru' ? 'Неверный пароль (по умолчанию: robrun-admin)' : 'Invalid password (default: robrun-admin)');
    }
  };

  const openNewMod = () => {
    setIsNewMod(true);
    setEditingMod({
      title: '',
      category: 'redux',
      tier: 'PRO',
      version: 'v1.0.0',
      fpsDelta: '+20 FPS',
      sizeMb: 640,
      cdnUrl: 'https://cdn.robrun.graphics/packs/new-pack.rrgp',
      thumbnail: THUMB_PRESETS[0].path,
      previewBefore: './assets/generated/redux-before.png',
      previewAfter: './assets/generated/redux-after.png',
      descRu: '',
      descEn: '',
      isPublished: true,
    });
  };

  const handleSaveMod = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingMod || !editingMod.title?.trim()) return;
    if (isNewMod) {
      await dataClient.createMod(editingMod);
      onNotify(lang === 'ru' ? `Мод «${editingMod.title}» создан` : `Created "${editingMod.title}"`);
    } else if (editingMod.id) {
      await dataClient.updateMod(editingMod.id, editingMod);
      onNotify(lang === 'ru' ? `Мод «${editingMod.title}» обновлён` : `Updated "${editingMod.title}"`);
    }
    setEditingMod(null);
    await loadAll();
    onPublicDataChanged();
  };

  const handleTogglePublish = async (mod: ModRecord) => {
    await dataClient.updateMod(mod.id, { isPublished: !mod.isPublished });
    await loadAll();
    onPublicDataChanged();
    onNotify(
      mod.isPublished
        ? lang === 'ru'
          ? `${mod.title} скрыт из каталога`
          : `${mod.title} hidden`
        : lang === 'ru'
        ? `${mod.title} опубликован`
        : `${mod.title} published`
    );
  };

  const handleDeleteMod = async (mod: ModRecord) => {
    await dataClient.deleteMod(mod.id);
    await loadAll();
    onPublicDataChanged();
    onNotify(lang === 'ru' ? `Удалено: ${mod.title}` : `Deleted: ${mod.title}`);
  };

  const handleGenerateKeys = async () => {
    const created = await dataClient.generateKeys(genPlan, genCount);
    await loadAll();
    onNotify(
      lang === 'ru'
        ? `Сгенерировано ключей: ${created.length}`
        : `Generated ${created.length} license keys`
    );
  };

  const handleKeyAction = async (id: string, action: 'reset_hwid' | 'revoke' | 'restore') => {
    await dataClient.patchKey(id, action);
    await loadAll();
    onNotify(`Key action: ${action}`);
  };

  const handleUserAction = async (u: UserRecord, patch: Partial<UserRecord> & { resetHwid?: boolean }) => {
    await dataClient.updateUser(u.id, patch);
    await loadAll();
    onNotify(`Updated user ${u.username}`);
  };

  const handleTestLauncherAuth = async () => {
    const res = await dataClient.testLauncherAuth(testCode, testHwid);
    setTestResp(JSON.stringify(res, null, 2));
    await loadAll();
  };

  if (!authed) {
    return (
      <div style={{ maxWidth: 420, margin: '48px auto' }}>
        <form onSubmit={handleLogin} className="mono-card" style={{ padding: 28, display: 'grid', gap: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Lock size={18} />
            <h2 className="rrg-display" style={{ margin: 0, fontSize: 20 }}>Admin Console</h2>
          </div>
          <p style={{ margin: 0, fontSize: 13, color: '#A1A1AA' }}>
            {lang === 'ru' ? 'Демо-пароль: robrun-admin' : 'Default password: robrun-admin'}
          </p>
          <input
            type="password"
            className="mono-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit" className="btn-white">
            {lang === 'ru' ? 'Войти' : 'Sign In'}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="section-header" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16, alignItems: 'flex-end' }}>
        <div>
          <span className="status-pill pill-inverted" style={{ marginBottom: 10 }}>
            ADMIN CONSOLE // {dataClient.backendMode === 'sqlite' ? 'SQLITE LIVE' : 'GH-PAGES SANDBOX'}
          </span>
          <h2 className="section-title">{lang === 'ru' ? 'Управление коммерческим продуктом' : 'Commercial SaaS Admin Console'}</h2>
          <p className="section-sub">
            {lang === 'ru'
              ? 'CRUD каталога модов, выпуск лицензионных ключей, управление клиентами/HWID и тестирование API лаунчера.'
              : 'Full Mod Catalog CRUD, license key generator, customer/HWID management & launcher endpoint testing.'}
          </p>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {dataClient.backendMode === 'sandbox' && (
            <button
              type="button"
              className="btn-ghost"
              onClick={() => {
                dataClient.resetSandbox();
                loadAll();
                onPublicDataChanged();
                onNotify(lang === 'ru' ? 'Демо-данные сброшены' : 'Demo store reset');
              }}
            >
              <RotateCcw size={14} /> {lang === 'ru' ? 'Сбросить демо-БД' : 'Reset Demo DB'}
            </button>
          )}
          <button type="button" className="btn-ghost" onClick={loadAll}>
            <RefreshCw size={14} /> {lang === 'ru' ? 'Обновить' : 'Refresh'}
          </button>
          <button type="button" className="btn-ghost" onClick={() => setAuthed(false)}>
            <Lock size={14} />
          </button>
        </div>
      </div>

      {/* Sub-navigation */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 24, background: '#0B0C0F', padding: 5, borderRadius: 12, border: '1px solid rgba(255,255,255,0.09)' }}>
        {[
          { id: 'overview', icon: <BarChart3 size={14} />, ru: 'Аналитика и Логи', en: 'Analytics & Logs' },
          { id: 'mods', icon: <Database size={14} />, ru: `Каталог модов (${mods.length})`, en: `Mod Catalog (${mods.length})` },
          { id: 'keys', icon: <KeyRound size={14} />, ru: `Ключи лицензий (${keys.length})`, en: `License Keys (${keys.length})` },
          { id: 'users', icon: <Users size={14} />, ru: `Клиенты и Заказы (${users.length})`, en: `Users & Orders (${users.length})` },
          { id: 'launcher', icon: <Terminal size={14} />, ru: 'API Лаунчера', en: 'Launcher API' },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            className={`nav-tab ${tab === item.id ? 'active' : ''}`}
            onClick={() => setTab(item.id as AdminTab)}
          >
            {item.icon} {lang === 'ru' ? item.ru : item.en}
          </button>
        ))}
      </div>

      {/* TAB 1: OVERVIEW & ANALYTICS */}
      {tab === 'overview' && analytics && (
        <div>
          <div className="grid-4" style={{ marginBottom: 24 }}>
            <div className="mono-card" style={{ padding: 20 }}>
              <div className="rrg-mono" style={{ fontSize: 11, color: '#71717A', marginBottom: 6 }}>
                {lang === 'ru' ? 'ВЫРУЧКА (PAID)' : 'TOTAL REVENUE'}
              </div>
              <div className="rrg-display" style={{ fontSize: 28, fontWeight: 900 }}>{analytics.revenueRub.toLocaleString()} ₽</div>
              <div className="rrg-mono" style={{ fontSize: 12, color: '#A1A1AA', marginTop: 4 }}>${analytics.revenueUsd} • {analytics.ordersCount} orders</div>
            </div>

            <div className="mono-card" style={{ padding: 20 }}>
              <div className="rrg-mono" style={{ fontSize: 11, color: '#71717A', marginBottom: 6 }}>
                {lang === 'ru' ? 'АКТИВНЫЕ КЛЮЧИ' : 'ACTIVE LICENSES'}
              </div>
              <div className="rrg-display" style={{ fontSize: 28, fontWeight: 900 }}>{analytics.activeSubscriptions}</div>
              <div className="rrg-mono" style={{ fontSize: 12, color: '#6EE7B7', marginTop: 4 }}>PRO + LIFETIME</div>
            </div>

            <div className="mono-card" style={{ padding: 20 }}>
              <div className="rrg-mono" style={{ fontSize: 11, color: '#71717A', marginBottom: 6 }}>
                {lang === 'ru' ? 'ВСЕГО СКАЧИВАНИЙ' : 'TOTAL DOWNLOADS'}
              </div>
              <div className="rrg-display" style={{ fontSize: 28, fontWeight: 900 }}>{analytics.totalDownloads.toLocaleString()}</div>
              <div className="rrg-mono" style={{ fontSize: 12, color: '#A1A1AA', marginTop: 4 }}>CDN Packs</div>
            </div>

            <div className="mono-card" style={{ padding: 20 }}>
              <div className="rrg-mono" style={{ fontSize: 11, color: '#71717A', marginBottom: 6 }}>
                {lang === 'ru' ? 'МОДЫ В КАТАЛОГЕ' : 'PUBLISHED MODS'}
              </div>
              <div className="rrg-display" style={{ fontSize: 28, fontWeight: 900 }}>{analytics.publishedMods} / {analytics.totalMods}</div>
              <div className="rrg-mono" style={{ fontSize: 12, color: '#A1A1AA', marginTop: 4 }}>Live / Drafts</div>
            </div>
          </div>

          <div className="mono-card" style={{ padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, marginBottom: 14 }}>
              <Activity size={16} /> {lang === 'ru' ? 'Журнал событий (Audit Log)' : 'System Audit Log'}
            </div>
            <div style={{ display: 'grid', gap: 8 }}>
              {analytics.recentLogs.map((log) => (
                <div key={log.id} style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, padding: '10px 12px', background: '#07080A', borderRadius: 8, border: '1px solid rgba(255,255,255,0.07)', fontSize: 12.5 }}>
                  <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <span className="status-pill pill-mono">{log.action}</span>
                    <strong style={{ color: '#FFFFFF' }}>{log.target}</strong>
                    <span style={{ color: '#A1A1AA' }}>{log.details}</span>
                  </div>
                  <span className="rrg-mono" style={{ fontSize: 11, color: '#71717A' }}>
                    {log.actor} • {new Date(log.created_at).toLocaleTimeString()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: MODS CRUD */}
      {tab === 'mods' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', gap: 12 }}>
            <div style={{ fontSize: 13.5, color: '#A1A1AA' }}>
              {lang === 'ru'
                ? 'Добавляйте сборки, редактируйте версии/CDN-ссылки или скрывайте черновики — витрина обновляется сразу.'
                : 'Add packs, edit versions/CDN URLs or toggle draft visibility — updates storefront immediately.'}
            </div>
            <button type="button" className="btn-white" onClick={openNewMod}>
              <Plus size={15} /> {lang === 'ru' ? 'Добавить мод' : 'Add New Mod'}
            </button>
          </div>

          <div className="mono-card" style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: 13 }}>
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', background: '#0B0C0F', color: '#A1A1AA' }}>
                  <th style={{ padding: '14px 16px' }}>{lang === 'ru' ? 'Сборка' : 'Mod Pack'}</th>
                  <th style={{ padding: '14px 16px' }}>{lang === 'ru' ? 'Категория' : 'Category'}</th>
                  <th style={{ padding: '14px 16px' }}>Tier</th>
                  <th style={{ padding: '14px 16px' }}>{lang === 'ru' ? 'Версия / FPS' : 'Ver / FPS'}</th>
                  <th style={{ padding: '14px 16px' }}>{lang === 'ru' ? 'Скачивания' : 'Downloads'}</th>
                  <th style={{ padding: '14px 16px' }}>{lang === 'ru' ? 'Статус' : 'Status'}</th>
                  <th style={{ padding: '14px 16px', textAlign: 'right' }}>{lang === 'ru' ? 'Действия' : 'Actions'}</th>
                </tr>
              </thead>
              <tbody>
                {mods.map((mod) => (
                  <tr key={mod.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                    <td style={{ padding: '12px 16px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <img src={mod.thumbnail} alt={mod.title} style={{ width: 64, height: 38, objectFit: 'cover', borderRadius: 6 }} />
                        <div>
                          <div style={{ fontWeight: 700, color: '#FFFFFF' }}>{mod.title}</div>
                          <div className="rrg-mono" style={{ fontSize: 11, color: '#71717A' }}>{mod.slug}</div>
                        </div>
                      </div>
                    </td>
                    <td className="rrg-mono" style={{ padding: '12px 16px', textTransform: 'uppercase' }}>{mod.category}</td>
                    <td style={{ padding: '12px 16px' }}>
                      <span className={`status-pill ${mod.tier === 'PRO' ? 'pill-inverted' : 'pill-mono'}`}>{mod.tier}</span>
                    </td>
                    <td className="rrg-mono" style={{ padding: '12px 16px' }}>
                      {mod.version} <span style={{ color: '#6EE7B7' }}>({mod.fpsDelta})</span>
                    </td>
                    <td className="rrg-mono" style={{ padding: '12px 16px' }}>{mod.downloads.toLocaleString()}</td>
                    <td style={{ padding: '12px 16px' }}>
                      <span className={`status-pill ${mod.isPublished ? 'pill-green' : 'pill-red'}`}>
                        {mod.isPublished ? 'PUBLISHED' : 'DRAFT'}
                      </span>
                    </td>
                    <td style={{ padding: '12px 16px', textAlign: 'right' }}>
                      <div style={{ display: 'inline-flex', gap: 6 }}>
                        <button
                          type="button"
                          className="btn-ghost"
                          style={{ padding: '6px 10px' }}
                          title={mod.isPublished ? 'Hide' : 'Publish'}
                          onClick={() => handleTogglePublish(mod)}
                        >
                          {mod.isPublished ? <EyeOff size={14} /> : <Eye size={14} />}
                        </button>
                        <button
                          type="button"
                          className="btn-ghost"
                          style={{ padding: '6px 10px' }}
                          onClick={() => {
                            setIsNewMod(false);
                            setEditingMod({ ...mod });
                          }}
                        >
                          <Edit3 size={14} />
                        </button>
                        <button
                          type="button"
                          className="btn-danger"
                          style={{ padding: '6px 10px' }}
                          onClick={() => handleDeleteMod(mod)}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: LICENSE KEYS */}
      {tab === 'keys' && (
        <div>
          <div className="mono-card" style={{ padding: 18, marginBottom: 20, display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ fontWeight: 700, fontSize: 15 }}>
              {lang === 'ru' ? 'Генератор лицензионных ключей' : 'License Key Generator'}
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
              <select className="mono-select" style={{ width: 210 }} value={genPlan} onChange={(e) => setGenPlan(e.target.value as typeof genPlan)}>
                <option value="PRO_MONTH">Syndicate PRO (30d)</option>
                <option value="SYNDICATE_LIFETIME">Looty Lifetime</option>
              </select>
              <select className="mono-select" style={{ width: 110 }} value={genCount} onChange={(e) => setGenCount(Number(e.target.value))}>
                <option value={1}>1 key</option>
                <option value={3}>3 keys</option>
                <option value={5}>5 keys</option>
                <option value={10}>10 keys</option>
              </select>
              <button type="button" className="btn-white" onClick={handleGenerateKeys}>
                <Plus size={14} /> {lang === 'ru' ? 'Выпустить' : 'Generate'}
              </button>
            </div>
          </div>

          <div className="mono-card" style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: 13 }}>
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', background: '#0B0C0F', color: '#A1A1AA' }}>
                  <th style={{ padding: '13px 16px' }}>Key Code</th>
                  <th style={{ padding: '13px 16px' }}>Plan</th>
                  <th style={{ padding: '13px 16px' }}>Status</th>
                  <th style={{ padding: '13px 16px' }}>Owner / HWID</th>
                  <th style={{ padding: '13px 16px', textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {keys.map((k) => (
                  <tr key={k.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                    <td className="rrg-mono" style={{ padding: '12px 16px', fontWeight: 700 }}>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                        <span>{k.code}</span>
                        <button
                          type="button"
                          className="btn-ghost"
                          style={{ padding: '3px 7px' }}
                          onClick={() => {
                            copyText(k.code);
                            onNotify(`Copied ${k.code}`);
                          }}
                        >
                          <Copy size={12} />
                        </button>
                      </div>
                    </td>
                    <td className="rrg-mono" style={{ padding: '12px 16px', fontSize: 12 }}>{k.plan}</td>
                    <td style={{ padding: '12px 16px' }}>
                      <span className={`status-pill ${k.status === 'ACTIVE' ? 'pill-green' : k.status === 'REVOKED' ? 'pill-red' : 'pill-mono'}`}>
                        {k.status}
                      </span>
                    </td>
                    <td className="rrg-mono" style={{ padding: '12px 16px', fontSize: 12, color: '#A1A1AA' }}>
                      {k.owner_name || '—'} / {k.bound_hwid || 'UNBOUND'}
                    </td>
                    <td style={{ padding: '12px 16px', textAlign: 'right' }}>
                      <div style={{ display: 'inline-flex', gap: 6 }}>
                        <button type="button" className="btn-ghost" style={{ padding: '6px 10px', fontSize: 11 }} onClick={() => handleKeyAction(k.id, 'reset_hwid')}>
                          Reset HWID
                        </button>
                        {k.status !== 'REVOKED' ? (
                          <button type="button" className="btn-danger" onClick={() => handleKeyAction(k.id, 'revoke')}>
                            Revoke
                          </button>
                        ) : (
                          <button type="button" className="btn-ghost" style={{ padding: '6px 10px', fontSize: 11 }} onClick={() => handleKeyAction(k.id, 'restore')}>
                            Restore
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 4: USERS & ORDERS */}
      {tab === 'users' && (
        <div style={{ display: 'grid', gap: 24 }}>
          <div className="mono-card" style={{ overflowX: 'auto' }}>
            <div style={{ padding: '14px 18px', borderBottom: '1px solid rgba(255,255,255,0.08)', fontWeight: 700 }}>
              {lang === 'ru' ? 'Пользователи' : 'Registered Users'}
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: 13 }}>
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', background: '#0B0C0F', color: '#A1A1AA' }}>
                  <th style={{ padding: '12px 16px' }}>User / Discord</th>
                  <th style={{ padding: '12px 16px' }}>Plan</th>
                  <th style={{ padding: '12px 16px' }}>HWID</th>
                  <th style={{ padding: '12px 16px' }}>Status</th>
                  <th style={{ padding: '12px 16px', textAlign: 'right' }}>Manage</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                    <td style={{ padding: '12px 16px' }}>
                      <div style={{ fontWeight: 700 }}>{u.username}</div>
                      <div className="rrg-mono" style={{ fontSize: 11, color: '#71717A' }}>{u.discord_tag} • {u.email}</div>
                    </td>
                    <td style={{ padding: '12px 16px' }}>
                      <select
                        className="mono-select"
                        style={{ width: 120, padding: '5px 8px', fontSize: 12 }}
                        value={u.plan}
                        onChange={(e) => handleUserAction(u, { plan: e.target.value as UserRecord['plan'] })}
                      >
                        <option value="FREE">FREE</option>
                        <option value="PRO">PRO</option>
                        <option value="LIFETIME">LIFETIME</option>
                      </select>
                    </td>
                    <td className="rrg-mono" style={{ padding: '12px 16px', fontSize: 11, color: '#A1A1AA' }}>{u.hwid || 'UNBOUND'}</td>
                    <td style={{ padding: '12px 16px' }}>
                      <span className={`status-pill ${u.status === 'ACTIVE' ? 'pill-green' : 'pill-red'}`}>{u.status}</span>
                    </td>
                    <td style={{ padding: '12px 16px', textAlign: 'right' }}>
                      <div style={{ display: 'inline-flex', gap: 6 }}>
                        <button type="button" className="btn-ghost" style={{ padding: '6px 10px', fontSize: 11 }} onClick={() => handleUserAction(u, { resetHwid: true })}>
                          Reset HWID
                        </button>
                        <button
                          type="button"
                          className={u.status === 'ACTIVE' ? 'btn-danger' : 'btn-ghost'}
                          style={{ padding: '6px 10px', fontSize: 11 }}
                          onClick={() => handleUserAction(u, { status: u.status === 'ACTIVE' ? 'BANNED' : 'ACTIVE' })}
                        >
                          {u.status === 'ACTIVE' ? 'Ban' : 'Unban'}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mono-card" style={{ overflowX: 'auto' }}>
            <div style={{ padding: '14px 18px', borderBottom: '1px solid rgba(255,255,255,0.08)', fontWeight: 700 }}>
              {lang === 'ru' ? 'История платежей (Orders)' : 'Orders Ledger'}
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: 13 }}>
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', background: '#0B0C0F', color: '#A1A1AA' }}>
                  <th style={{ padding: '12px 16px' }}>Order ID</th>
                  <th style={{ padding: '12px 16px' }}>Customer</th>
                  <th style={{ padding: '12px 16px' }}>Plan</th>
                  <th style={{ padding: '12px 16px' }}>Amount</th>
                  <th style={{ padding: '12px 16px' }}>Gateway</th>
                  <th style={{ padding: '12px 16px' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o) => (
                  <tr key={o.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                    <td className="rrg-mono" style={{ padding: '11px 16px', fontWeight: 700 }}>{o.id}</td>
                    <td style={{ padding: '11px 16px' }}>{o.username}</td>
                    <td className="rrg-mono" style={{ padding: '11px 16px', fontSize: 12 }}>{o.plan}</td>
                    <td className="rrg-mono" style={{ padding: '11px 16px' }}>{o.amount_rub} ₽ (${o.amount_usd})</td>
                    <td style={{ padding: '11px 16px', color: '#A1A1AA' }}>{o.payment_method}</td>
                    <td style={{ padding: '11px 16px' }}>
                      <span className="status-pill pill-green">{o.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 5: LAUNCHER HANDSHAKE TESTER */}
      {tab === 'launcher' && (
        <div className="mono-card" style={{ padding: 24, display: 'grid', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontWeight: 700, fontSize: 16 }}>
            <ShieldAlert size={18} /> POST /api/launcher/auth — {lang === 'ru' ? 'Тестер авторизации лаунчера' : 'Desktop Launcher Auth Tester'}
          </div>
          <div className="grid-3" style={{ gap: 12 }}>
            <input className="mono-input rrg-mono" value={testCode} onChange={(e) => setTestCode(e.target.value)} placeholder="License Code" />
            <input className="mono-input rrg-mono" value={testHwid} onChange={(e) => setTestHwid(e.target.value)} placeholder="HWID" />
            <button type="button" className="btn-white" onClick={handleTestLauncherAuth}>
              <Check size={15} /> {lang === 'ru' ? 'Проверить Handshake' : 'Test Auth'}
            </button>
          </div>
          {testResp && (
            <pre className="rrg-mono" style={{ margin: 0, padding: 16, borderRadius: 10, background: '#050507', border: '1px solid rgba(255,255,255,0.12)', fontSize: 12.5, color: '#E4E4E7' }}>
              {testResp}
            </pre>
          )}
        </div>
      )}

      {/* CREATE / EDIT MOD MODAL */}
      {editingMod && (
        <div className="modal-backdrop" onClick={() => setEditingMod(null)}>
          <form className="modal-panel" onClick={(e) => e.stopPropagation()} onSubmit={handleSaveMod} style={{ display: 'grid', gap: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 className="rrg-display" style={{ margin: 0, fontSize: 20 }}>
                {isNewMod ? (lang === 'ru' ? 'Новый мод-пак' : 'Create Mod Pack') : (lang === 'ru' ? 'Редактировать мод' : 'Edit Mod Pack')}
              </h3>
              <button type="button" className="btn-ghost" style={{ padding: 7 }} onClick={() => setEditingMod(null)}>
                <X size={16} />
              </button>
            </div>

            <div className="grid-2" style={{ gap: 12 }}>
              <div>
                <label className="rrg-mono" style={{ display: 'block', fontSize: 11, color: '#A1A1AA', marginBottom: 5 }}>TITLE</label>
                <input
                  className="mono-input"
                  required
                  value={editingMod.title || ''}
                  onChange={(e) => setEditingMod({ ...editingMod, title: e.target.value })}
                  placeholder="E.g. Obsidian Rain Redux"
                />
              </div>
              <div>
                <label className="rrg-mono" style={{ display: 'block', fontSize: 11, color: '#A1A1AA', marginBottom: 5 }}>VERSION</label>
                <input
                  className="mono-input rrg-mono"
                  value={editingMod.version || ''}
                  onChange={(e) => setEditingMod({ ...editingMod, version: e.target.value })}
                />
              </div>
            </div>

            <div className="grid-4" style={{ gap: 10 }}>
              <div>
                <label className="rrg-mono" style={{ display: 'block', fontSize: 11, color: '#A1A1AA', marginBottom: 5 }}>CATEGORY</label>
                <select
                  className="mono-select"
                  value={editingMod.category || 'redux'}
                  onChange={(e) => setEditingMod({ ...editingMod, category: e.target.value as ModCategory })}
                >
                  <option value="redux">redux</option>
                  <option value="fps">fps</option>
                  <option value="hud">hud</option>
                  <option value="weapons">weapons</option>
                </select>
              </div>
              <div>
                <label className="rrg-mono" style={{ display: 'block', fontSize: 11, color: '#A1A1AA', marginBottom: 5 }}>TIER</label>
                <select
                  className="mono-select"
                  value={editingMod.tier || 'FREE'}
                  onChange={(e) => setEditingMod({ ...editingMod, tier: e.target.value as ModTier })}
                >
                  <option value="FREE">FREE</option>
                  <option value="PRO">PRO</option>
                </select>
              </div>
              <div>
                <label className="rrg-mono" style={{ display: 'block', fontSize: 11, color: '#A1A1AA', marginBottom: 5 }}>FPS DELTA</label>
                <input
                  className="mono-input rrg-mono"
                  value={editingMod.fpsDelta || ''}
                  onChange={(e) => setEditingMod({ ...editingMod, fpsDelta: e.target.value })}
                />
              </div>
              <div>
                <label className="rrg-mono" style={{ display: 'block', fontSize: 11, color: '#A1A1AA', marginBottom: 5 }}>SIZE (MB)</label>
                <input
                  type="number"
                  className="mono-input rrg-mono"
                  value={editingMod.sizeMb ?? 500}
                  onChange={(e) => setEditingMod({ ...editingMod, sizeMb: Number(e.target.value) })}
                />
              </div>
            </div>

            <div>
              <label className="rrg-mono" style={{ display: 'block', fontSize: 11, color: '#A1A1AA', marginBottom: 5 }}>CDN URL</label>
              <input
                className="mono-input rrg-mono"
                value={editingMod.cdnUrl || ''}
                onChange={(e) => setEditingMod({ ...editingMod, cdnUrl: e.target.value })}
              />
            </div>

            <div>
              <label className="rrg-mono" style={{ display: 'block', fontSize: 11, color: '#A1A1AA', marginBottom: 5 }}>COVER ART PRESET</label>
              <select
                className="mono-select"
                value={editingMod.thumbnail || THUMB_PRESETS[0].path}
                onChange={(e) => setEditingMod({ ...editingMod, thumbnail: e.target.value })}
              >
                {THUMB_PRESETS.map((p) => (
                  <option key={p.path} value={p.path}>{p.label}</option>
                ))}
              </select>
            </div>

            <div className="grid-2" style={{ gap: 10 }}>
              <div>
                <label className="rrg-mono" style={{ display: 'block', fontSize: 11, color: '#A1A1AA', marginBottom: 5 }}>DESC (RU)</label>
                <textarea
                  rows={2}
                  className="mono-textarea"
                  value={editingMod.descRu || ''}
                  onChange={(e) => setEditingMod({ ...editingMod, descRu: e.target.value })}
                />
              </div>
              <div>
                <label className="rrg-mono" style={{ display: 'block', fontSize: 11, color: '#A1A1AA', marginBottom: 5 }}>DESC (EN)</label>
                <textarea
                  rows={2}
                  className="mono-textarea"
                  value={editingMod.descEn || ''}
                  onChange={(e) => setEditingMod({ ...editingMod, descEn: e.target.value })}
                />
              </div>
            </div>

            <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', fontSize: 13.5 }}>
              <input
                type="checkbox"
                checked={editingMod.isPublished ?? true}
                onChange={(e) => setEditingMod({ ...editingMod, isPublished: e.target.checked })}
                style={{ width: 17, height: 17, accentColor: '#FFFFFF' }}
              />
              <span>{lang === 'ru' ? 'Опубликовать сразу в публичном каталоге' : 'Publish immediately to live catalog'}</span>
            </label>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 6 }}>
              <button type="button" className="btn-ghost" onClick={() => setEditingMod(null)}>
                {lang === 'ru' ? 'Отмена' : 'Cancel'}
              </button>
              <button type="submit" className="btn-white">
                <Check size={15} /> {lang === 'ru' ? 'Сохранить' : 'Save Mod'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
