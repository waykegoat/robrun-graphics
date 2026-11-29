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
  const [tierFilter, setTierFilter] = useState<'ALL' | 'FREE' | 'PRO'>('ALL');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<ModRecord | null>(null);
  const [sliderPct, setSliderPct] = useState(50);

  const filtered = mods.filter((m) => {
    if (cat !== 'all' && m.category !== cat) return false;
    if (tierFilter !== 'ALL' && m.tier !== tierFilter) return false;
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
          ? 'Для PRO-пака активируйте ключ в разделе «Кабинет» (демо-ключ: RRG-PRO-2026-DEMO)'
          : 'Activate a PRO key in Cabinet first (demo key: RRG-PRO-2026-DEMO)'
      );
      return;
    }
    const updated = await dataClient.incrementDownload(mod.id);
    if (selected?.id === mod.id) setSelected(updated);
    onModsUpdated();
    onNotify(
      lang === 'ru'
        ? `Загрузка пакета ${mod.title} (${mod.version}) запущена`
        : `Downloading ${mod.title} (${mod.version})`
    );
  };

  return (
    <div>
      <div className="section-header">
        <span className="status-pill pill-mono" style={{ marginBottom: 10 }}>
          CATALOG // LIVE INVENTORY
        </span>
        <h2 className="section-title">{lang === 'ru' ? 'Каталог сборок ROB RUN' : 'ROB RUN Mod Catalog'}</h2>
        <p className="section-sub">
          {lang === 'ru'
            ? 'Все опубликованные редуксы, HUD, прицелы и оптимизаторы. Новые сборки, добавленные в админке, появляются здесь мгновенно.'
            : 'All published Redux presets, HUD packs, crosshairs & FPS boosters synced live from the Admin Console.'}
        </p>
      </div>

      {/* Filters Toolbar */}
      <div className="mono-card" style={{ padding: 16, marginBottom: 24, display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {(['all', 'redux', 'fps', 'hud', 'weapons'] as const).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`nav-tab ${cat === c ? 'active' : ''}`}
              style={{ border: '1px solid rgba(255,255,255,0.1)', textTransform: 'uppercase' }}
            >
              {c}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
          <div style={{ display: 'inline-flex', background: '#07080A', padding: 3, borderRadius: 9, border: '1px solid rgba(255,255,255,0.12)' }}>
            {(['ALL', 'FREE', 'PRO'] as const).map((tf) => (
              <button
                key={tf}
                type="button"
                className={`lang-btn ${tierFilter === tf ? 'active' : ''}`}
                onClick={() => setTierFilter(tf)}
              >
                {tf}
              </button>
            ))}
          </div>

          <div style={{ position: 'relative', width: 240 }}>
            <Search size={14} color="#71717A" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="text"
              className="mono-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={lang === 'ru' ? 'Поиск по названию...' : 'Search packs...'}
              style={{ paddingLeft: 34 }}
            />
          </div>
        </div>
      </div>

      {/* Mod Grid */}
      <div className="grid-3">
        {filtered.map((mod) => (
          <div key={mod.id} className="mono-card" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            <div
              onClick={() => {
                setSliderPct(50);
                setSelected(mod);
              }}
              style={{ position: 'relative', height: 185, cursor: 'pointer' }}
            >
              <img src={mod.thumbnail} alt={mod.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,transparent 45%, rgba(5,5,7,0.88) 100%)' }} />
              <span className={`status-pill ${mod.tier === 'PRO' ? 'pill-inverted' : 'pill-mono'}`} style={{ position: 'absolute', top: 12, left: 12 }}>
                {mod.tier}
              </span>
              <span className="status-pill pill-green" style={{ position: 'absolute', top: 12, right: 12, background: 'rgba(5,5,7,0.86)' }}>
                {mod.fpsDelta}
              </span>
              <span className="rrg-mono" style={{ position: 'absolute', bottom: 10, left: 14, fontSize: 11, color: '#D4D4D8' }}>
                {mod.category.toUpperCase()} • {mod.version}
              </span>
            </div>

            <div style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
              <div style={{ fontWeight: 800, fontSize: 17 }}>{mod.title}</div>
              <div style={{ fontSize: 13.5, color: '#A1A1AA', lineHeight: 1.55, flex: 1 }}>
                {lang === 'ru' ? mod.descRu : mod.descEn}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 12, borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                <span className="rrg-mono" style={{ fontSize: 12, color: '#71717A' }}>
                  {mod.sizeMb} MB • ↓ {mod.downloads.toLocaleString()}
                </span>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button
                    type="button"
                    className="btn-ghost"
                    style={{ padding: '7px 12px', fontSize: 12 }}
                    onClick={() => setSelected(mod)}
                  >
                    {lang === 'ru' ? 'Превью' : 'Preview'}
                  </button>
                  <button
                    type="button"
                    className="btn-white"
                    style={{ padding: '7px 13px', fontSize: 12 }}
                    onClick={() => handleDownload(mod)}
                  >
                    <Download size={13} /> {lang === 'ru' ? 'Скачать' : 'Get'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Mod Details Modal */}
      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <div className="modal-panel" style={{ width: 'min(820px, 100%)' }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span className={`status-pill ${selected.tier === 'PRO' ? 'pill-inverted' : 'pill-mono'}`}>{selected.tier}</span>
                <h3 className="rrg-display" style={{ margin: 0, fontSize: 22 }}>{selected.title}</h3>
              </div>
              <button type="button" className="btn-ghost" style={{ padding: 7 }} onClick={() => setSelected(null)}>
                <X size={16} />
              </button>
            </div>

            <div className="compare-container" style={{ marginBottom: 14 }}>
              <img src={selected.previewAfter} alt="After" />
              <div style={{ position: 'absolute', inset: 0, clipPath: `inset(0 ${100 - sliderPct}% 0 0)` }}>
                <img src={selected.previewBefore} alt="Before" />
              </div>
              <div className="compare-divider" style={{ left: `${sliderPct}%` }}>
                <div className="compare-knob">
                  <SlidersHorizontal size={16} />
                </div>
              </div>
            </div>
            <input
              type="range"
              min={5}
              max={95}
              value={sliderPct}
              onChange={(e) => setSliderPct(Number(e.target.value))}
              style={{ width: '100%', accentColor: '#FFFFFF', marginBottom: 16 }}
            />

            <p style={{ color: '#D4D4D8', fontSize: 14, lineHeight: 1.6, marginBottom: 16 }}>
              {lang === 'ru' ? selected.descRu : selected.descEn}
            </p>

            <div style={{ padding: 12, background: '#07080A', borderRadius: 10, border: '1px solid rgba(255,255,255,0.1)', marginBottom: 18 }}>
              <div className="rrg-mono" style={{ fontSize: 11, color: '#71717A', marginBottom: 4 }}>CDN PACKAGE URL</div>
              <div className="rrg-mono" style={{ fontSize: 12, color: '#E4E4E7', wordBreak: 'break-all' }}>{selected.cdnUrl}</div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
              <span className="rrg-mono" style={{ fontSize: 12, color: '#A1A1AA' }}>
                {selected.version} • {selected.sizeMb} MB • {selected.fpsDelta} • ↓ {selected.downloads.toLocaleString()}
              </span>
              <button type="button" className="btn-white" onClick={() => handleDownload(selected)}>
                <Download size={15} /> {lang === 'ru' ? 'Скачать / Установить' : 'Download / Install'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
