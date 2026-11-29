import React, { useState } from 'react';
import { Download, Search, SlidersHorizontal, X } from 'lucide-react';
import { Lang } from '../i18n';
import { dataClient, ModCategory, ModRecord } from '../services/dataClient';

interface CatalogViewProps {
  lang: Lang;
  mods: ModRecord[];
  userPlan: 'FREE' | 'PRO' | 'LIFETIME';
  onModsUpdated: () => void;
  onNotify: (msg: string) => void;
}

export const CatalogView: React.FC<CatalogViewProps> = ({
  lang,
  mods,
  userPlan,
  onModsUpdated,
  onNotify,
}) => {
  const [cat, setCat] = useState<'all' | ModCategory>('all');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<ModRecord | null>(null);
  const [sliderPct, setSliderPct] = useState(50);

  const filtered = mods.filter((m) => {
    if (cat !== 'all' && m.category !== cat) return false;
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      return m.title.toLowerCase().includes(q) || m.descRu.toLowerCase().includes(q) || m.descEn.toLowerCase().includes(q);
    }
    return true;
  });

  const handleDownload = async (mod: ModRecord) => {
    if (mod.tier === 'PRO' && userPlan === 'FREE') {
      onNotify(
        lang === 'ru'
          ? 'Для PRO-сборки активируйте ключ в Профиле (демо: RRG-PRO-2026-DEMO)'
          : 'Activate a PRO key in Profile first (demo: RRG-PRO-2026-DEMO)'
      );
      return;
    }
    const updated = await dataClient.incrementDownload(mod.id);
    if (selected?.id === mod.id) setSelected(updated);
    onModsUpdated();
    onNotify(lang === 'ru' ? `Загрузка ${mod.title} запущена` : `Downloading ${mod.title}`);
  };

  return (
    <div>
      <div className="section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16 }}>
        <div>
          <h2 className="section-title">{lang === 'ru' ? 'Каталог сборок' : 'Mod Catalog'}</h2>
          <p className="section-sub">
            {lang === 'ru' ? 'Редуксы, оптимизация FPS, HUD и прицелы.' : 'Redux presets, FPS boosts, HUD & static reticles.'}
          </p>
        </div>

        <div style={{ position: 'relative', width: 240 }}>
          <Search size={14} color="#71717A" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }} />
          <input
            type="text"
            className="mono-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={lang === 'ru' ? 'Поиск...' : 'Search...'}
            style={{ paddingLeft: 34 }}
          />
        </div>
      </div>

      {/* Minimal Category Pills */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 24 }}>
        {(['all', 'redux', 'fps', 'hud', 'weapons'] as const).map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            className={`nav-tab ${cat === c ? 'active' : ''}`}
            style={{ border: '1px solid rgba(255,255,255,0.1)', textTransform: 'uppercase' }}
          >
            {c === 'all' ? (lang === 'ru' ? 'Все' : 'All') : c}
          </button>
        ))}
      </div>

      {/* Clean 3-column Grid */}
      <div className="grid-3">
        {filtered.map((mod) => (
          <div key={mod.id} className="mono-card" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            <div
              onClick={() => {
                setSliderPct(50);
                setSelected(mod);
              }}
              style={{ position: 'relative', height: 170, cursor: 'pointer' }}
            >
              <img src={mod.thumbnail} alt={mod.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <span className={`status-pill ${mod.tier === 'PRO' ? 'pill-inverted' : 'pill-mono'}`} style={{ position: 'absolute', top: 10, left: 10 }}>
                {mod.tier}
              </span>
              <span className="rrg-mono" style={{ position: 'absolute', top: 10, right: 10, fontSize: 11, fontWeight: 700, padding: '3px 8px', borderRadius: 6, background: 'rgba(5,5,7,0.85)', color: '#E4E4E7' }}>
                {mod.fpsDelta}
              </span>
            </div>

            <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <span style={{ fontWeight: 700, fontSize: 15.5 }}>{mod.title}</span>
                <span className="rrg-mono" style={{ fontSize: 11, color: '#71717A' }}>{mod.version}</span>
              </div>
              <div style={{ fontSize: 13, color: '#A1A1AA', lineHeight: 1.5, flex: 1 }}>
                {lang === 'ru' ? mod.descRu : mod.descEn}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 10, borderTop: '1px solid rgba(255,255,255,0.07)' }}>
                <span className="rrg-mono" style={{ fontSize: 11, color: '#71717A' }}>
                  {mod.sizeMb} MB • ↓ {mod.downloads.toLocaleString()}
                </span>
                <button
                  type="button"
                  className="btn-white"
                  style={{ padding: '6px 12px', fontSize: 12 }}
                  onClick={() => handleDownload(mod)}
                >
                  <Download size={13} /> {lang === 'ru' ? 'Скачать' : 'Get'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Preview Modal */}
      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <div className="modal-panel" style={{ width: 'min(760px, 100%)' }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span className={`status-pill ${selected.tier === 'PRO' ? 'pill-inverted' : 'pill-mono'}`}>{selected.tier}</span>
                <h3 className="rrg-display" style={{ margin: 0, fontSize: 20 }}>{selected.title}</h3>
              </div>
              <button type="button" className="btn-ghost" style={{ padding: 7 }} onClick={() => setSelected(null)}>
                <X size={16} />
              </button>
            </div>

            <div className="compare-container" style={{ marginBottom: 12 }}>
              <img src={selected.previewAfter} alt="After" />
              <div style={{ position: 'absolute', inset: 0, clipPath: `inset(0 ${100 - sliderPct}% 0 0)` }}>
                <img src={selected.previewBefore} alt="Before" />
              </div>
              <div className="compare-divider" style={{ left: `${sliderPct}%` }}>
                <div className="compare-knob">
                  <SlidersHorizontal size={15} />
                </div>
              </div>
            </div>
            <input
              type="range"
              min={5}
              max={95}
              value={sliderPct}
              onChange={(e) => setSliderPct(Number(e.target.value))}
              style={{ width: '100%', accentColor: '#FFFFFF', marginBottom: 14 }}
            />

            <p style={{ color: '#D4D4D8', fontSize: 13.5, lineHeight: 1.6, marginBottom: 16 }}>
              {lang === 'ru' ? selected.descRu : selected.descEn}
            </p>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
              <span className="rrg-mono" style={{ fontSize: 12, color: '#A1A1AA' }}>
                {selected.version} • {selected.sizeMb} MB • {selected.fpsDelta}
              </span>
              <button type="button" className="btn-white" onClick={() => handleDownload(selected)}>
                <Download size={14} /> {lang === 'ru' ? 'Скачать сборку' : 'Download Pack'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
