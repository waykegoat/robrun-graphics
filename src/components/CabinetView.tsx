import React, { useEffect, useState } from 'react';
import { Check, Download, FolderCheck, KeyRound, Play, Terminal } from 'lucide-react';
import { Lang } from '../i18n';
import { dataClient, ModRecord } from '../services/dataClient';

interface CabinetViewProps {
  lang: Lang;
  mods: ModRecord[];
  userPlan: 'FREE' | 'PRO' | 'LIFETIME';
  lastIssuedKey: string | null;
  onPlanUpgraded: (plan: 'FREE' | 'PRO' | 'LIFETIME') => void;
  onNotify: (msg: string) => void;
}

export const CabinetView: React.FC<CabinetViewProps> = ({
  lang,
  mods,
  userPlan,
  lastIssuedKey,
  onPlanUpgraded,
  onNotify,
}) => {
  const [keyInput, setKeyInput] = useState(lastIssuedKey || 'RRG-PRO-2026-DEMO');
  const [username, setUsername] = useState('waykegoat');
  const [hwid] = useState('HWID-WIN11-8F4A-91C2');
  const [manifestJson, setManifestJson] = useState<string>('');
  const [installedIds, setInstalledIds] = useState<string[]>(['mod-fps-boost']);
  const [installingId, setInstallingId] = useState<string | null>(null);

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

  const handleRedeem = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await dataClient.redeemKey(keyInput, username, hwid);
      onPlanUpgraded(res.plan);
      onNotify(
        lang === 'ru'
          ? `Ключ активирован! Ваш статус: ${res.plan}`
          : `License activated! Active tier: ${res.plan}`
      );
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Activation error');
    }
  };

  const handleInstall = async (mod: ModRecord) => {
    if (mod.tier === 'PRO' && userPlan === 'FREE') {
      onNotify(
        lang === 'ru'
          ? 'Сначала активируйте PRO ключ справа (демо: RRG-PRO-2026-DEMO)'
          : 'Activate a PRO key first (demo: RRG-PRO-2026-DEMO)'
      );
      return;
    }
    setInstallingId(mod.id);
    setTimeout(async () => {
      setInstallingId(null);
      setInstalledIds((curr) => (curr.includes(mod.id) ? curr : [...curr, mod.id]));
      await dataClient.incrementDownload(mod.id);
      onNotify(lang === 'ru' ? `${mod.title} установлен в Steam/ROB RUN` : `${mod.title} installed`);
    }, 650);
  };

  return (
    <div>
      <div className="section-header">
        <span className="status-pill pill-mono" style={{ marginBottom: 10 }}>
          CLIENT CABINET &amp; LAUNCHER API
        </span>
        <h2 className="section-title">{lang === 'ru' ? 'Личный кабинет и Лаунчер' : 'Client Cabinet & Launcher'}</h2>
        <p className="section-sub">
          {lang === 'ru'
            ? 'Активируйте лицензионный ключ, привяжите HWID и посмотрите, как десктопный лаунчер получает JSON-манифест модов с сервера.'
            : 'Redeem license keys, bind your HWID and inspect the live Desktop Launcher JSON manifest.'}
        </p>
      </div>

      <div className="grid-2" style={{ marginBottom: 28 }}>
        {/* Account & HWID Status */}
        <div className="mono-card" style={{ padding: 22, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <img src="./assets/noir/keyart-chrome-stealth-emblem.png" alt="Avatar" style={{ width: 48, height: 48, borderRadius: 10 }} />
              <div>
                <div style={{ fontWeight: 800, fontSize: 17 }}>{username}</div>
                <div className="rrg-mono" style={{ fontSize: 11, color: '#71717A' }}>{hwid}</div>
              </div>
            </div>
            <span className={`status-pill ${userPlan === 'FREE' ? 'pill-mono' : 'pill-green'}`}>
              {userPlan}
            </span>
          </div>

          <div style={{ padding: 14, borderRadius: 10, background: '#07080A', border: '1px solid rgba(255,255,255,0.09)', display: 'grid', gap: 8, fontSize: 13 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#71717A' }}>{lang === 'ru' ? 'Путь к игре:' : 'Game Path:'}</span>
              <span className="rrg-mono" style={{ color: '#E4E4E7' }}>Steam\common\ROB RUN</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#71717A' }}>{lang === 'ru' ? 'Режим хранилища:' : 'Backend Mode:'}</span>
              <span className="rrg-mono" style={{ color: '#E4E4E7' }}>
                {dataClient.backendMode === 'sqlite' ? 'SQLITE LIVE API' : 'GH-PAGES SANDBOX'}
              </span>
            </div>
          </div>
        </div>

        {/* Key Activation Form */}
        <form onSubmit={handleRedeem} className="mono-card" style={{ padding: 22, display: 'grid', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: 15 }}>
            <KeyRound size={16} /> {lang === 'ru' ? 'Активация лицензионного ключа' : 'Redeem License Key'}
          </div>
          <div className="grid-2" style={{ gap: 10 }}>
            <input
              className="mono-input"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Username"
            />
            <input
              className="mono-input rrg-mono"
              value={keyInput}
              onChange={(e) => setKeyInput(e.target.value)}
              placeholder="RRG-PRO-XXXX-XXXX"
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <span className="rrg-mono" style={{ fontSize: 11, color: '#71717A' }}>
              Demo key: RRG-PRO-2026-DEMO
            </span>
            <button type="submit" className="btn-white">
              {lang === 'ru' ? 'Активировать ключ' : 'Activate Key'}
            </button>
          </div>
        </form>
      </div>

      {/* Desktop Launcher Prototype */}
      <div className="mono-card" style={{ overflow: 'hidden', marginBottom: 28 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 20px', background: '#0B0C0F', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <img src="./assets/logos/rrg-mono-mark.svg" alt="RRG" style={{ width: 22, height: 22 }} />
            <span className="rrg-mono" style={{ fontSize: 12, fontWeight: 700 }}>ROB RUN GRAPHICS // LAUNCHER CLIENT v2.4.1</span>
          </div>
          <span className="status-pill pill-green">
            <FolderCheck size={11} /> STEAM VERIFIED
          </span>
        </div>

        <div style={{ padding: 20, display: 'grid', gap: 10 }}>
          {mods.map((mod) => {
            const isInst = installedIds.includes(mod.id);
            const isBusy = installingId === mod.id;
            return (
              <div
                key={mod.id}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '100px 1fr auto',
                  gap: 16,
                  alignItems: 'center',
                  padding: 12,
                  borderRadius: 12,
                  background: '#08090C',
                  border: '1px solid rgba(255,255,255,0.09)',
                }}
              >
                <img src={mod.thumbnail} alt={mod.title} style={{ width: 100, height: 58, objectFit: 'cover', borderRadius: 8 }} />
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                    <span style={{ fontWeight: 700 }}>{mod.title}</span>
                    <span className={`status-pill ${mod.tier === 'PRO' ? 'pill-inverted' : 'pill-mono'}`}>{mod.tier}</span>
                    <span className="rrg-mono" style={{ fontSize: 11, color: '#A1A1AA' }}>{mod.version}</span>
                  </div>
                  <div style={{ fontSize: 12.5, color: '#71717A' }}>
                    {lang === 'ru' ? mod.descRu : mod.descEn}
                  </div>
                </div>
                <button
                  type="button"
                  className={isInst ? 'btn-ghost' : 'btn-white'}
                  style={{ minWidth: 132 }}
                  onClick={() => handleInstall(mod)}
                >
                  {isInst ? (
                    <>
                      <Check size={14} /> {lang === 'ru' ? 'Установлено' : 'Installed'}
                    </>
                  ) : isBusy ? (
                    '...'
                  ) : (
                    <>
                      <Download size={14} /> {lang === 'ru' ? 'Установить' : 'Install'}
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>

        <div style={{ padding: '14px 20px', background: '#0B0C0F', borderTop: '1px solid rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="rrg-mono" style={{ fontSize: 12, color: '#A1A1AA' }}>
            {installedIds.length} active modules • DirectX 12 Ready
          </span>
          <button type="button" className="btn-white" onClick={() => onNotify('Launching ROB RUN...')}>
            <Play size={14} fill="#050507" /> {lang === 'ru' ? 'ЗАПУСТИТЬ ROB RUN' : 'LAUNCH ROB RUN'}
          </button>
        </div>
      </div>

      {/* Live Launcher Manifest API Preview */}
      <div className="mono-card" style={{ padding: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700 }}>
            <Terminal size={16} /> GET /api/launcher/manifest.json
          </div>
          <button type="button" className="btn-ghost" style={{ padding: '6px 12px', fontSize: 12 }} onClick={loadManifest}>
            Refresh JSON
          </button>
        </div>
        <pre
          className="rrg-mono"
          style={{
            margin: 0,
            padding: 16,
            borderRadius: 10,
            background: '#050507',
            border: '1px solid rgba(255,255,255,0.1)',
            fontSize: 12,
            color: '#D4D4D8',
            maxHeight: 280,
            overflow: 'auto',
          }}
        >
          {manifestJson}
        </pre>
      </div>
    </div>
  );
};
