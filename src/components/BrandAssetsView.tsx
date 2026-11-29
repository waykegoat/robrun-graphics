import React, { useState } from 'react';
import { Download, Image as ImageIcon, Layers } from 'lucide-react';
import { Lang } from '../i18n';
import { SOCIAL_TEMPLATES, SocialPlatform } from '../tokensData';
import { triggerDownload } from '../utils/exportHelpers';

interface BrandAssetsViewProps {
  lang: Lang;
  onNotify: (msg: string) => void;
}

export const BrandAssetsView: React.FC<BrandAssetsViewProps> = ({ lang, onNotify }) => {
  const [filter, setFilter] = useState<'all' | SocialPlatform>('all');

  const visible =
    filter === 'all' ? SOCIAL_TEMPLATES : SOCIAL_TEMPLATES.filter((s) => s.platform === filter);

  const rawKeyArts = [
    { name: 'Wireframe -> Noir Split', file: './assets/noir/keyart-wireframe-to-noir-split.png' },
    { name: 'Noir Harbor Heist', file: './assets/noir/keyart-noir-harbor-heist.png' },
    { name: 'Chrome Stealth Emblem', file: './assets/noir/keyart-chrome-stealth-emblem.png' },
    { name: 'Vertical Noir Alley', file: './assets/noir/keyart-vertical-noir-alley.png' },
    { name: 'Tactical Optics Macro', file: './assets/noir/keyart-tactical-optics-macro.png' },
  ];

  const logos = [
    { name: 'Monochrome Emblem Mark (SVG)', file: './assets/logos/rrg-mono-mark.svg', dl: 'rrg-mono-mark.svg' },
    { name: 'Mono White Wordmark (SVG)', file: './assets/logos/rrg-mono-white.svg', dl: 'rrg-mono-white.svg' },
  ];

  return (
    <div>
      <div className="section-header">
        <span className="status-pill pill-mono" style={{ marginBottom: 10 }}>
          BRAND KIT &amp; SOCIAL MEDIA PACK
        </span>
        <h2 className="section-title">
          {lang === 'ru' ? 'Готовые ассеты для соцсетей и логотипы' : 'Monochrome Brand & Social Media Kit'}
        </h2>
        <p className="section-sub">
          {lang === 'ru'
            ? 'Все 11 готовых PNG-баннеров (Discord, ВК, Telegram, YouTube, Steam OG) и чистые исходники ключевых артов без текста.'
            : 'All 11 production PNG banners (Discord, VK, Telegram, YouTube, Steam OG) plus textless noir key art masters.'}
        </p>
      </div>

      {/* Filter Bar */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 22 }}>
        {(['all', 'discord', 'vk', 'telegram', 'youtube', 'web'] as const).map((p) => (
          <button
            key={p}
            type="button"
            className={`nav-tab ${filter === p ? 'active' : ''}`}
            style={{ border: '1px solid rgba(255,255,255,0.12)', textTransform: 'uppercase' }}
            onClick={() => setFilter(p)}
          >
            {p}
          </button>
        ))}
      </div>

      {/* Rendered Monochrome PNGs */}
      <div className="grid-2" style={{ marginBottom: 38 }}>
        {visible.map((spec) => (
          <div key={spec.id} className="mono-card" style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="status-pill pill-mono">{spec.platform}</span>
              <span className="rrg-mono" style={{ fontSize: 11, color: '#71717A' }}>{spec.width} × {spec.height} px</span>
            </div>

            <div style={{ background: '#050507', borderRadius: 10, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'center', maxHeight: 290 }}>
              <img
                src={`./assets/socials/${spec.exportFilename}`}
                alt={spec.exportFilename}
                style={{ width: '100%', height: '100%', objectFit: 'contain' }}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 14.5 }}>{lang === 'ru' ? spec.nameRu : spec.nameEn}</div>
                <div className="rrg-mono" style={{ fontSize: 11, color: '#71717A' }}>{spec.exportFilename}</div>
              </div>
              <button
                type="button"
                className="btn-white"
                style={{ padding: '8px 13px', fontSize: 12, flexShrink: 0 }}
                onClick={() => {
                  triggerDownload(`./assets/socials/${spec.exportFilename}`, spec.exportFilename);
                  onNotify(`Downloaded ${spec.exportFilename}`);
                }}
              >
                <Download size={13} /> PNG
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Textless Key Art Masters */}
      <h3 className="rrg-display" style={{ fontSize: 20, marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
        <ImageIcon size={18} /> {lang === 'ru' ? 'Чистые исходники без текста (Raw Key Art)' : 'Textless Key Art Masters'}
      </h3>
      <div className="grid-3" style={{ marginBottom: 34 }}>
        {rawKeyArts.map((art) => (
          <div key={art.name} className="mono-card" style={{ padding: 14, display: 'grid', gap: 10 }}>
            <img src={art.file} alt={art.name} style={{ width: '100%', height: 170, objectFit: 'cover', borderRadius: 10 }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: 700, fontSize: 13.5 }}>{art.name}</span>
              <button
                type="button"
                className="btn-ghost"
                style={{ padding: '6px 10px', fontSize: 12 }}
                onClick={() => {
                  triggerDownload(art.file, `${art.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.png`);
                  onNotify(`Downloaded ${art.name}`);
                }}
              >
                <Download size={13} /> PNG
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Vector SVG Marks */}
      <h3 className="rrg-display" style={{ fontSize: 20, marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
        <Layers size={18} /> {lang === 'ru' ? 'Векторные логотипы (SVG)' : 'Vector Logos (SVG)'}
      </h3>
      <div className="grid-2">
        {logos.map((lg) => (
          <div key={lg.name} className="mono-card" style={{ padding: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
            <img src={lg.file} alt={lg.name} style={{ height: 52, maxWidth: '65%', objectFit: 'contain' }} />
            <button
              type="button"
              className="btn-white"
              style={{ padding: '8px 14px', fontSize: 12 }}
              onClick={() => {
                triggerDownload(lg.file, lg.dl);
                onNotify(`Downloaded ${lg.dl}`);
              }}
            >
              <Download size={13} /> SVG
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
