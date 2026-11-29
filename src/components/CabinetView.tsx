import React, { useEffect, useState } from 'react';
import { Check, ChevronDown, ChevronUp, Download, KeyRound, Play, Terminal } from 'lucide-react';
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
  const [showJson, setShowJson] = useState(false);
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
          ? 'Активируйте PRO ключ справа (демо: RRG-PRO-2026-DEMO)'
          : 'Redeem a PRO key first (demo: RRG-PRO-2026-DEMO)'
      );
      return;
    }
    setInstallingId(mod.id);
    setTimeout(async () => {
      setInstallingId(null);
      setInstalledIds((curr) => (curr.includes(mod.id) ? curr : [...curr, mod.id]));
      await dataClient.incrementDownload(mod.id);
      onNotify(lang === 'ru' ? `${mod.title} установлен` : `${mod.title} installed`);
    }, 550);
  };

  return (
    <div>
      <div className="section-header">
        <h2 className="section-title">{lang === 'ru' ? 'Профиль и лаунчер' : 'Profile & Launcher'}</h2>
        <p className="section-sub">
          {lang === 'ru'
            ? 'Активация лицензионного ключа и управление установленными сборками.'
            : 'Redeem license keys and manage installed ROB RUN packs.'}
        </p>
      </div>

      <div className="grid-2" style={{ marginBottom: 24 }}>
        <div className="mono-card" style={{ padding: 20, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <img src="./assets/noir/keyart-chrome-stealth-emblem.png" alt="Avatar" style={{ width: 44, height: 44, borderRadius: 9 }} />
              <div>
                <div style={{ fontWeight: 700, fontSize: 16 }}>{username}</div>
                <div className="rrg-mono" style={{ fontSize: 11, color: '#71717A' }}>{hwid}</div>
              </div>
            </div>
            <span className={`status-pill ${userPlan === 'FREE' ? 'pill-mono' : 'pill-green'}`}>
              {userPlan}
            </span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, paddingTop: 12, borderTop: '1px solid rgba(255,255,255,0.08)' }}>
            <span style={{ color: '#71717A' }}>Steam Path</span>
            <span className="rrg-mono" style={{ color: '#D4D4D8' }}>Steam\common\ROB RUN</span>
          </div>
        </div>

        <form onSubmit={handleRedeem} className="mono-card" style={{ padding: 20, display: 'grid', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: 14.5 }}>
            <KeyRound size={15} /> {lang === 'ru' ? 'Активация ключа' : 'Activate License Key'}
          </div>
          <div className="grid-2" style={{ gap: 10 }}>
            <input className="mono-input" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Username" />
            <input className="mono-input rrg-mono" value={keyInput} onChange={(e) => setKeyInput(e.target.value)} placeholder="RRG-PRO-XXXX-XXXX" />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
            <span className="rrg-mono" style={{ fontSize: 11, color: '#71717A' }}>Demo: RRG-PRO-2026-DEMO</span>
            <button type="submit" className="btn-white" style={{ padding: '8px 14px', fontSize: 12.5 }}>
              {lang === 'ru' ? 'Активировать' : 'Redeem'}
            </button>
          </div>
        </form>
      </div>

      {/* Minimalist Launcher List */}
      <div className="mono-card" style={{ overflow: 'hidden', marginBottom: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 18px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <img src="./assets/noir/keyart-chrome-stealth-emblem.png" alt="RRG" style={{ width: 22, height: 22, borderRadius: 5 }} />
            <span className="rrg-mono" style={{ fontSize: 12, fontWeight: 700 }}>LAUNCHER v2.4</span>
          </div>
          <button type="button" className="btn-white" style={{ padding: '6px 12px', fontSize: 12 }} onClick={() => onNotify('Launching ROB RUN...')}>
            <Play size={12} fill="#050507" /> {lang === 'ru' ? 'ЗАПУСТИТЬ ROB RUN' : 'LAUNCH'}
          </button>
        </div>

        <div style={{ padding: 14, display: 'grid', gap: 8 }}>
          {mods.map((mod) => {
            const isInst = installedIds.includes(mod.id);
            const isBusy = installingId === mod.id;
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
                    <div className="rrg-mono" style={{ fontSize: 11, color: '#71717A' }}>{mod.version} • {mod.fpsDelta}</div>
                  </div>
                </div>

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
