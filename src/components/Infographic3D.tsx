import React, { useState } from 'react';
import { Crosshair, Gauge, Layers } from 'lucide-react';
import { Lang } from '../i18n';

interface Infographic3DProps {
  lang: Lang;
}

interface LayerSpec {
  id: 'fps' | 'shaders' | 'hud';
  index: string;
  titleRu: string;
  titleEn: string;
  metric: string;
  subRu: string;
  subEn: string;
  zBase: number;
  zIndex: number;
  icon: React.ReactNode;
}

const LAYERS: LayerSpec[] = [
  {
    id: 'fps',
    index: '01',
    titleRu: 'Оптимизация FPS',
    titleEn: 'FPS Core Engine',
    metric: '+45 FPS',
    subRu: 'Отключение тяжёлого мусора, AMD CAS, ровный фреймтайм',
    subEn: 'Stripped heavy debris, AMD CAS & stable frame times',
    zBase: 0,
    zIndex: 1,
    icon: <Gauge size={15} />,
  },
  {
    id: 'shaders',
    index: '02',
    titleRu: 'Нуар-шейдеры и SSR',
    titleEn: 'Noir Shaders & SSR',
    metric: 'PBR WET',
    subRu: 'Чёткие тени, отражения мокрого асфальта без мыла',
    subEn: 'Sharp contrast shadows & wet asphalt reflections',
    zBase: 86,
    zIndex: 2,
    icon: <Layers size={15} />,
  },
  {
    id: 'hud',
    index: '03',
    titleRu: 'Тактический HUD и прицелы',
    titleEn: 'Tactical HUD & Optics',
    metric: '0 MS DELAY',
    subRu: '40 статичных прицелов, минимум шума на экране',
    subEn: '40 static reticles, zero screen clutter',
    zBase: 172,
    zIndex: 3,
    icon: <Crosshair size={15} />,
  },
];

export const Infographic3D: React.FC<Infographic3DProps> = ({ lang }) => {
  const [active, setActive] = useState<'fps' | 'shaders' | 'hud'>('hud');
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const current = LAYERS.find((l) => l.id === active) || LAYERS[2];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 8, ry: nx * 10 });
  };

  return (
    <div
      className="iso-wrapper"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
    >
      {/* 3D Perspective Stage */}
      <div className="iso-stage">
        <div
          className="iso-rig"
          style={{
            transform: `rotateX(${54 + tilt.rx}deg) rotateZ(${-32 + tilt.ry}deg)`,
          }}
        >
          <div className="iso-base-shadow" />
          <div className="iso-spine" />

          {LAYERS.map((layer) => {
            const isSel = layer.id === active;
            const activeIdx = LAYERS.findIndex((x) => x.id === active);
            const currIdx = LAYERS.findIndex((x) => x.id === layer.id);
            const explodeAbove = currIdx > activeIdx ? 22 : 0;
            const zOffset = layer.zBase + (isSel ? 10 : 0) + explodeAbove;
            return (
              <button
                key={layer.id}
                type="button"
                onClick={() => setActive(layer.id)}
                onMouseEnter={() => setActive(layer.id)}
                className={`iso-plate ${isSel ? 'selected' : ''}`}
                style={{
                  transform: `translateZ(${zOffset}px)`,
                  zIndex: layer.zIndex,
                  opacity: isSel ? 1 : 0.62,
                }}
              >
                <div className="iso-plate-inner">
                  <div className="iso-plate-top">
                    <span className="rrg-mono iso-idx">{layer.index}</span>
                    <span className="rrg-mono iso-metric">{layer.metric}</span>
                  </div>
                  <div className="iso-plate-title">
                    {layer.icon}
                    <span>{lang === 'ru' ? layer.titleRu : layer.titleEn}</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Layer Selector + Readout */}
      <div className="iso-readout">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10, gap: 8 }}>
          <div style={{ display: 'flex', gap: 5 }}>
            {LAYERS.map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => setActive(l.id)}
                className={`lang-btn ${active === l.id ? 'active' : ''}`}
                style={{ padding: '4px 9px' }}
              >
                {l.index}
              </button>
            ))}
          </div>
          <span className="rrg-mono" style={{ fontSize: 11, color: '#FFFFFF', fontWeight: 700 }}>
            62 → 107 FPS
          </span>
        </div>
        <div style={{ fontWeight: 700, fontSize: 14, color: '#FFFFFF', marginBottom: 2 }}>
          {lang === 'ru' ? current.titleRu : current.titleEn}
        </div>
        <div style={{ fontSize: 12.5, color: '#71717A' }}>
          {lang === 'ru' ? current.subRu : current.subEn}
        </div>
      </div>
    </div>
  );
};
