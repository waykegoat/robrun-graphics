import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  CreditCard,
  Download,
  FolderOpen,
  KeyRound,
  Lock,
  LogIn,
  LogOut,
  Mail,
  Play,
  RefreshCw,
  Shield,
  Sparkles,
  Terminal,
  User,
  UserPlus,
  Zap,
} from 'lucide-react';
import { Lang } from '../i18n';
import { dataClient, ModRecord, UserRecord } from '../services/dataClient';

interface CabinetViewProps {
  lang: Lang;
  mods: ModRecord[];
  currentUser: UserRecord | null;
  userPlan: 'FREE' | 'PRO' | 'LIFETIME';
  lastIssuedKey: string | null;
  onNavigateStore?: () => void;
  onUserChanged: (user: UserRecord | null) => void;
  onPlanUpgraded: (plan: 'FREE' | 'PRO' | 'LIFETIME') => void;
  onNotify: (msg: string) => void;
}

export const CabinetView: React.FC<CabinetViewProps> = ({
  lang,
  mods,
  currentUser,
  userPlan,
  lastIssuedKey,
  onNavigateStore,
  onUserChanged,
  onPlanUpgraded,
  onNotify,
}) => {
  // Auth Form State (when logged out)
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [loginIdentifier, setLoginIdentifier] = useState('waykegoat');
  const [loginPassword, setLoginPassword] = useState('robrun2026');
  const [regUsername, setRegUsername] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regDiscord, setRegDiscord] = useState('');
  const [authSubmitting, setAuthSubmitting] = useState(false);

  // Cabinet & Launcher State (when logged in)
  const [keyInput, setKeyInput] = useState(lastIssuedKey || 'RRG-PRO-2026-DEMO');
  const [hwid] = useState('HWID-WIN11-8F4A-91C2');
  const [manifestJson, setManifestJson] = useState<string>('');
  const [showJson, setShowJson] = useState(false);
  const [installedIds, setInstalledIds] = useState<string[]>(['mod-fps-boost']);
  const [installingId, setInstallingId] = useState<string | null>(null);
  const [isLauncherDownloading, setIsLauncherDownloading] = useState(false);

  useEffect(() => {
    if (lastIssuedKey) setKeyInput(lastIssuedKey);
  }, [lastIssuedKey]);

  const loadManifest = async () => {
    const m = await dataClient.getLauncherManifest();
    setManifestJson(JSON.stringify(m, null, 2));
  };

  useEffect(() => {
    loadManifest();
  }, [mods]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginIdentifier.trim() || !loginPassword) {
      onNotify(lang === 'ru' ? 'Введите логин и пароль' : 'Enter login and password');
      return;
    }
    setAuthSubmitting(true);
    try {
      const user = await dataClient.loginUser(loginIdentifier, loginPassword);
      onUserChanged(user);
      onPlanUpgraded(user.plan);
      onNotify(lang === 'ru' ? `Добро пожаловать, ${user.username}` : `Welcome back, ${user.username}`);
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!regUsername.trim() || !regEmail.trim() || !regPassword) {
      onNotify(lang === 'ru' ? 'Заполните обязательные поля' : 'Fill required fields');
      return;
    }
    setAuthSubmitting(true);
    try {
      const user = await dataClient.registerUser(regUsername, regEmail, regPassword, regDiscord);
      onUserChanged(user);
      onPlanUpgraded(user.plan);
      onNotify(lang === 'ru' ? `Аккаунт ${user.username} создан` : `Account ${user.username} created`);
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Registration failed');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleLogout = async () => {
    await dataClient.logoutUser();
    onUserChanged(null);
    onPlanUpgraded('FREE');
    onNotify(lang === 'ru' ? 'Вы вышли из личного кабинета' : 'Signed out successfully');
  };

  const handleRedeem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;
    try {
      const res = await dataClient.redeemKey(keyInput, currentUser.username, currentUser.hwid || hwid);
      onPlanUpgraded(res.plan);
      const updatedUser: UserRecord = {
        ...currentUser,
        plan: res.plan,
        hwid: currentUser.hwid || hwid,
      };
      onUserChanged(updatedUser);
      dataClient.setCurrentUser(updatedUser);
      onNotify(
        lang === 'ru'
          ? `Ключ активирован. Статус: ${res.plan}`
          : `License activated. Tier: ${res.plan}`
      );
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Activation error');
    }
  };

  const handleInstall = async (mod: ModRecord) => {
    if (mod.tier === 'PRO' && userPlan === 'FREE') {
      onNotify(
        lang === 'ru'
          ? 'Для этого пака требуется подписка PRO или Lifetime (активируйте ключ справа)'
          : 'PRO or Lifetime tier required for this pack (redeem key on the right)'
      );
      return;
    }
    setInstallingId(mod.id);
    setTimeout(async () => {
      setInstallingId(null);
      setInstalledIds((curr) => (curr.includes(mod.id) ? curr : [...curr, mod.id]));
      await dataClient.incrementDownload(mod.id);
      onNotify(lang === 'ru' ? `${mod.title} установлен в папку Steam` : `${mod.title} installed to Steam`);
    }, 550);
  };

  const handleDownloadLauncher = () => {
    setIsLauncherDownloading(true);
    setTimeout(() => {
      setIsLauncherDownloading(false);
      onNotify(
        lang === 'ru'
          ? 'Установщик RobRunGraphics-Setup.exe (v2.4.1) готов к запуску'
          : 'RobRunGraphics-Setup.exe (v2.4.1) ready for installation'
      );
    }, 800);
  };

  // 1. UNCOMMITTED / NOT LOGGED IN STATE
  if (!currentUser) {
    return (
      <div style={{ maxWidth: 540, margin: '0 auto', paddingTop: 20 }}>
        <div className="section-header" style={{ textAlign: 'center' }}>
          <h2 className="section-title">{lang === 'ru' ? 'Личный кабинет' : 'Account Portal'}</h2>
          <p className="section-sub">
            {lang === 'ru'
              ? 'Авторизуйтесь для доступа к купленным ключам, синхронизации с лаунчером и HWID-привязкам.'
              : 'Sign in to access licensed keys, cloud launcher syncing, and HWID bindings.'}
          </p>
        </div>

        <div className="mono-card" style={{ padding: 24, marginTop: 16 }}>
          {/* Auth Tab Switcher */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              background: '#08090C',
              padding: 4,
              borderRadius: 8,
              border: '1px solid rgba(255,255,255,0.06)',
              marginBottom: 20,
            }}
          >
            <button
              type="button"
              className={authMode === 'login' ? 'btn-white' : 'btn-ghost'}
              style={{ padding: '8px 12px', fontSize: 13, justifyContent: 'center' }}
              onClick={() => setAuthMode('login')}
            >
              <LogIn size={14} /> {lang === 'ru' ? 'Вход' : 'Sign In'}
            </button>
            <button
              type="button"
              className={authMode === 'register' ? 'btn-white' : 'btn-ghost'}
              style={{ padding: '8px 12px', fontSize: 13, justifyContent: 'center' }}
              onClick={() => setAuthMode('register')}
            >
              <UserPlus size={14} /> {lang === 'ru' ? 'Регистрация' : 'Create Account'}
            </button>
          </div>

          {authMode === 'login' ? (
            <form onSubmit={handleLogin} style={{ display: 'grid', gap: 14 }}>
              <div>
                <label style={{ display: 'block', fontSize: 11.5, color: '#A1A1AA', marginBottom: 6 }} className="rrg-mono">
                  {lang === 'ru' ? 'ЛОГИН ИЛИ EMAIL' : 'USERNAME OR EMAIL'}
                </label>
                <div style={{ position: 'relative' }}>
                  <User size={15} style={{ position: 'absolute', left: 12, top: 12, color: '#71717A' }} />
                  <input
                    type="text"
                    required
                    value={loginIdentifier}
                    onChange={(e) => setLoginIdentifier(e.target.value)}
                    placeholder="waykegoat"
                    className="mono-input"
                    style={{ paddingLeft: 36, width: '100%' }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: 11.5, color: '#A1A1AA', marginBottom: 6 }} className="rrg-mono">
                  {lang === 'ru' ? 'ПАРОЛЬ' : 'PASSWORD'}
                </label>
                <div style={{ position: 'relative' }}>
                  <Lock size={15} style={{ position: 'absolute', left: 12, top: 12, color: '#71717A' }} />
                  <input
                    type="password"
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    className="mono-input"
                    style={{ paddingLeft: 36, width: '100%' }}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={authSubmitting}
                className="btn-white"
                style={{ padding: '11px', marginTop: 6, justifyContent: 'center', fontSize: 13.5 }}
              >
                {authSubmitting ? '...' : lang === 'ru' ? 'Войти в кабинет' : 'Authorize & Enter'}
              </button>

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingTop: 12,
                  borderTop: '1px solid rgba(255,255,255,0.06)',
                  fontSize: 11.5,
                  color: '#71717A',
                }}
              >
                <span>{lang === 'ru' ? 'Демо аккаунт:' : 'Demo account:'}</span>
                <button
                  type="button"
                  onClick={() => {
                    setLoginIdentifier('waykegoat');
                    setLoginPassword('robrun2026');
                  }}
                  className="rrg-mono"
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#E4E4E7',
                    textDecoration: 'underline',
                    cursor: 'pointer',
                    fontSize: 11.5,
                  }}
                >
                  waykegoat (LIFETIME) / robrun2026
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleRegister} style={{ display: 'grid', gap: 14 }}>
              <div>
                <label style={{ display: 'block', fontSize: 11.5, color: '#A1A1AA', marginBottom: 6 }} className="rrg-mono">
                  {lang === 'ru' ? 'ИМЯ ПОЛЬЗОВАТЕЛЯ' : 'USERNAME'}
                </label>
                <div style={{ position: 'relative' }}>
                  <User size={15} style={{ position: 'absolute', left: 12, top: 12, color: '#71717A' }} />
                  <input
                    type="text"
                    required
                    value={regUsername}
                    onChange={(e) => setRegUsername(e.target.value)}
                    placeholder="NightRider"
                    className="mono-input"
                    style={{ paddingLeft: 36, width: '100%' }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: 11.5, color: '#A1A1AA', marginBottom: 6 }} className="rrg-mono">
                  EMAIL
                </label>
                <div style={{ position: 'relative' }}>
                  <Mail size={15} style={{ position: 'absolute', left: 12, top: 12, color: '#71717A' }} />
                  <input
                    type="email"
                    required
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder="pilot@robrun.gg"
                    className="mono-input"
                    style={{ paddingLeft: 36, width: '100%' }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: 11.5, color: '#A1A1AA', marginBottom: 6 }} className="rrg-mono">
                  {lang === 'ru' ? 'ПАРОЛЬ' : 'PASSWORD'}
                </label>
                <div style={{ position: 'relative' }}>
                  <Lock size={15} style={{ position: 'absolute', left: 12, top: 12, color: '#71717A' }} />
                  <input
                    type="password"
                    required
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    placeholder="••••••••"
                    className="mono-input"
                    style={{ paddingLeft: 36, width: '100%' }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: 11.5, color: '#71717A', marginBottom: 6 }} className="rrg-mono">
                  DISCORD TAG ({lang === 'ru' ? 'НЕОБЯЗАТЕЛЬНО' : 'OPTIONAL'})
                </label>
                <input
                  type="text"
                  value={regDiscord}
                  onChange={(e) => setRegDiscord(e.target.value)}
                  placeholder="runner#9901"
                  className="mono-input"
                  style={{ width: '100%' }}
                />
              </div>

              <button
                type="submit"
                disabled={authSubmitting}
                className="btn-white"
                style={{ padding: '11px', marginTop: 6, justifyContent: 'center', fontSize: 13.5 }}
              >
                {authSubmitting ? '...' : lang === 'ru' ? 'Зарегистрироваться' : 'Create Free Account'}
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  // 2. AUTHENTICATED USER CABINET
  return (
    <div>
      <div className="section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h2 className="section-title">{lang === 'ru' ? 'Личный кабинет' : 'Personal Cabinet'}</h2>
          <p className="section-sub">
            {lang === 'ru'
              ? 'Управление вашим профилем, привязанным HWID и сборками ROB RUN.'
              : 'Manage your active subscription, linked hardware ID and local mod manifests.'}
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            type="button"
            onClick={handleDownloadLauncher}
            className="btn-white"
            style={{ padding: '7px 13px', fontSize: 12 }}
          >
            <Download size={13} /> {isLauncherDownloading ? '...' : lang === 'ru' ? 'Скачать лаунчер (.exe)' : 'Download Launcher (.exe)'}
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="btn-ghost"
            style={{ padding: '7px 12px', fontSize: 12 }}
          >
            <LogOut size={13} /> {lang === 'ru' ? 'Выйти' : 'Sign Out'}
          </button>
        </div>
      </div>

      {/* Quick Setup Onboarding Banner for FREE Users */}
      {currentUser.plan === 'FREE' && (
        <div
          className="mono-card"
          style={{
            padding: '16px 20px',
            marginBottom: 20,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 14,
            border: '1px solid rgba(255,255,255,0.2)',
            background: 'linear-gradient(180deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Sparkles size={20} color="#FFFFFF" />
            <div>
              <div style={{ fontWeight: 700, fontSize: 14.5 }}>
                {lang === 'ru' ? 'У вас активен базовый бесплатный тариф (FREE)' : 'Basic Free Tier Active'}
              </div>
              <div style={{ fontSize: 12.5, color: '#A1A1AA', marginTop: 2 }}>
                {lang === 'ru'
                  ? 'Оформите подписку PRO или активируйте ключ справа для доступа к редуксу Noir Harbor и прицелам.'
                  : 'Upgrade to PRO or activate your license key to unlock Noir Harbor Redux & reticles.'}
              </div>
            </div>
          </div>
          <button
            type="button"
            className="btn-white"
            style={{ padding: '8px 14px', fontSize: 12.5 }}
            onClick={() => {
              if (onNavigateStore) onNavigateStore();
              else window.location.hash = '#/';
            }}
          >
            <CreditCard size={13} /> {lang === 'ru' ? 'Выбрать тариф подписки' : 'Get PRO Subscription'}
          </button>
        </div>
      )}

      <div className="grid-2" style={{ marginBottom: 24 }}>
        {/* User Profile Card */}
        <div className="mono-card" style={{ padding: 20, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <img
                src="./assets/noir/keyart-chrome-stealth-emblem.png"
                alt="Avatar"
                style={{ width: 44, height: 44, borderRadius: 9, border: '1px solid rgba(255,255,255,0.1)' }}
              />
              <div>
                <div style={{ fontWeight: 700, fontSize: 16 }}>{currentUser.username}</div>
                <div className="rrg-mono" style={{ fontSize: 11, color: '#71717A' }}>
                  {currentUser.email}
                </div>
              </div>
            </div>
            <span className={`status-pill ${currentUser.plan === 'FREE' ? 'pill-mono' : 'pill-green'}`}>
              {currentUser.plan}
            </span>
          </div>

          <div style={{ display: 'grid', gap: 6, fontSize: 12, paddingTop: 10, borderTop: '1px solid rgba(255,255,255,0.08)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#71717A' }}>Discord</span>
              <span className="rrg-mono" style={{ color: '#D4D4D8' }}>{currentUser.discord_tag || '—'}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#71717A' }}>Bound HWID</span>
              <span className="rrg-mono" style={{ color: '#D4D4D8' }}>{currentUser.hwid || hwid}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#71717A' }}>Steam Path</span>
              <span className="rrg-mono" style={{ color: '#D4D4D8' }}>Steam\common\ROB RUN</span>
            </div>
          </div>
        </div>

        {/* License Key Activation Card */}
        <form onSubmit={handleRedeem} className="mono-card" style={{ padding: 20, display: 'grid', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: 14.5 }}>
            <KeyRound size={15} /> {lang === 'ru' ? 'Активация лицензионного ключа' : 'Redeem License Key'}
          </div>
          <div style={{ display: 'grid', gap: 8 }}>
            <label style={{ fontSize: 11, color: '#71717A' }} className="rrg-mono">
              {lang === 'ru' ? 'ВВЕДИТЕ КЛЮЧ ИЗ ЗАКАЗА' : 'ENTER PRO / LIFETIME KEY'}
            </label>
            <input
              className="mono-input rrg-mono"
              value={keyInput}
              onChange={(e) => setKeyInput(e.target.value)}
              placeholder="RRG-PRO-XXXX-XXXX"
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
            <span className="rrg-mono" style={{ fontSize: 11, color: '#71717A' }}>Demo: RRG-PRO-2026-DEMO</span>
            <button type="submit" className="btn-white" style={{ padding: '8px 14px', fontSize: 12.5 }}>
              {lang === 'ru' ? 'Активировать' : 'Redeem'}
            </button>
          </div>
        </form>
      </div>

      {/* Minimalist Desktop Launcher Control */}
      <div className="mono-card" style={{ overflow: 'hidden', marginBottom: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 18px', borderBottom: '1px solid rgba(255,255,255,0.08)', flexWrap: 'wrap', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <img src="./assets/noir/keyart-chrome-stealth-emblem.png" alt="RRG" style={{ width: 22, height: 22, borderRadius: 5 }} />
            <span className="rrg-mono" style={{ fontSize: 12, fontWeight: 700 }}>LAUNCHER v2.4.1 • ROB RUN</span>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              type="button"
              className="btn-ghost"
              style={{ padding: '6px 12px', fontSize: 12 }}
              onClick={() => onNotify(lang === 'ru' ? 'Папка Steam проверена: Steam/common/ROB RUN' : 'Steam directory verified')}
            >
              <FolderOpen size={13} /> {lang === 'ru' ? 'Папка игры' : 'Steam Folder'}
            </button>
            <button
              type="button"
              className="btn-white"
              style={{ padding: '6px 14px', fontSize: 12 }}
              onClick={() => onNotify(lang === 'ru' ? 'Запуск ROB RUN с активными модами...' : 'Launching ROB RUN with active packs...')}
            >
              <Play size={12} fill="#050507" /> {lang === 'ru' ? 'ЗАПУСТИТЬ ROB RUN' : 'LAUNCH ROB RUN'}
            </button>
          </div>
        </div>

        <div style={{ padding: 14, display: 'grid', gap: 8 }}>
          {mods.map((mod) => {
            const isInst = installedIds.includes(mod.id);
            const isBusy = installingId === mod.id;
            const requiresPro = mod.tier === 'PRO' && userPlan === 'FREE';

            return (
              <div
                key={mod.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 12,
                  padding: '10px 14px',
                  borderRadius: 10,
                  background: '#08090C',
                  border: '1px solid rgba(255,255,255,0.07)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <img src={mod.thumbnail} alt={mod.title} style={{ width: 64, height: 40, objectFit: 'cover', borderRadius: 6 }} />
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontWeight: 700, fontSize: 14 }}>{mod.title}</span>
                      <span className={`status-pill ${mod.tier === 'PRO' ? 'pill-inverted' : 'pill-mono'}`}>{mod.tier}</span>
                    </div>
                    <div className="rrg-mono" style={{ fontSize: 11, color: '#71717A' }}>
                      {mod.version} • {mod.fpsDelta} • {mod.sizeMb} MB
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  {requiresPro ? (
                    <span className="rrg-mono" style={{ fontSize: 11, color: '#71717A' }}>
                      {lang === 'ru' ? 'Нужен PRO' : 'PRO Required'}
                    </span>
                  ) : null}
                  <button
                    type="button"
                    className={isInst ? 'btn-ghost' : 'btn-white'}
                    style={{ padding: '7px 13px', fontSize: 12 }}
                    onClick={() => handleInstall(mod)}
                  >
                    {isInst ? (
                      <>
                        <Check size={13} /> {lang === 'ru' ? 'Установлено' : 'Installed'}
                      </>
                    ) : isBusy ? (
                      '...'
                    ) : (
                      <>
                        <Download size={13} /> {lang === 'ru' ? 'Установить' : 'Install'}
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Collapsible Launcher Manifest JSON */}
      <div className="mono-card" style={{ padding: '12px 18px' }}>
        <button
          type="button"
          onClick={() => setShowJson(!showJson)}
          style={{
            width: '100%',
            background: 'none',
            border: 'none',
            color: '#A1A1AA',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            cursor: 'pointer',
            padding: 0,
            fontSize: 12.5,
          }}
        >
          <span className="rrg-mono" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <Terminal size={14} /> GET /api/launcher/manifest.json
          </span>
          {showJson ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
        </button>
        {showJson && (
          <pre className="rrg-mono" style={{ marginTop: 12, padding: 14, borderRadius: 8, background: '#050507', fontSize: 11.5, color: '#D4D4D8', maxHeight: 240, overflow: 'auto' }}>
            {manifestJson}
          </pre>
        )}
      </div>
    </div>
  );
};
