import React, { useRef, useState } from 'react';
import {
  Check,
  CreditCard,
  Layers,
  Send,
  Shield,
  Sparkles,
  Zap,
} from 'lucide-react';
import { Lang } from '../i18n';
import { PRICING_TIERS } from '../tokensData';
import { Infographic3D } from './Infographic3D';

interface StorefrontViewProps {
  lang: Lang;
}

const REAL_SHOWCASE = [
  { id: 'skin-gucci-female', title: 'Костюм Gucci GG (Ж)', tag: 'Одежда · Кастом', img: './assets/previews/skin-gucci-female.png' },
  { id: 'skin-body-18-type-1-paint-1', title: 'Костюм Худи #18', tag: 'Одежда · Из игры', img: './assets/previews/skin-body-18-type-1-paint-1.png' },
  { id: 'skin-body-46-type-1-paint-1', title: 'Тактический #46', tag: 'Одежда · Из игры', img: './assets/previews/skin-body-46-type-1-paint-1.png' },
  { id: 'bag-bag-12-type-1-paint-1', title: 'Баул #12', tag: 'Сумки', img: './assets/previews/bag-bag-12-type-1-paint-1.png' },
  { id: 'head-2', title: 'Лицо #2', tag: 'Персонаж', img: './assets/previews/head-2.png' },
  { id: 'car-royal-e', title: 'Спорткар Royal E', tag: 'Машины', img: './assets/previews/car-royal-e.png' },
  { id: 'car-fukurou-tensa', title: 'Fukurou Tensa', tag: 'Машины', img: './assets/previews/car-fukurou-tensa.png' },
  { id: 'sky-dark-triad', title: 'Небо: THE DARK TRIAD', tag: 'Окружение', img: './assets/previews/sky-dark-triad.png' },
];

export const StorefrontView: React.FC<StorefrontViewProps> = ({ lang }) => {
  const [sliderPct, setSliderPct] = useState(50);
  const compareRef = useRef<HTMLDivElement>(null);
  const [checkoutTier, setCheckoutTier] = useState<{ id: string; name: string; price: string } | null>(null);
  const [tgInput, setTgInput] = useState('');
  const [payErr, setPayErr] = useState('');
  const [payBusy, setPayBusy] = useState(false);
  const tiers = PRICING_TIERS(lang);

  const handleWebPay = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkoutTier || !tgInput.trim()) return;
    setPayBusy(true);
    setPayErr('');
    try {
      const apiBase = window.location.hostname.includes('robrun-graphics.ru')
        ? 'https://api.robrun-graphics.ru'
        : 'http://45.89.110.221:8080';
      const res = await fetch(`${apiBase}/api/payments/web-create`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ telegram: tgInput.trim(), tariffId: checkoutTier.id }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || 'Ошибка создания платежа');
      if (data.paymentUrl) {
        window.location.href = data.paymentUrl;
      } else {
        setPayErr('Платёжный шлюз Platega.io подключается. Ожидайте активации.');
      }
    } catch (err: any) {
      setPayErr(err?.message || 'Ошибка соединения с сервером оплаты');
    } finally {
      setPayBusy(false);
    }
  };

  const handleSliderMove = (clientX: number) => {
    if (!compareRef.current) return;
    const rect = compareRef.current.getBoundingClientRect();
    const pct = Math.min(96, Math.max(4, ((clientX - rect.left) / rect.width) * 100));
    setSliderPct(pct);
  };

  return (
    <div>
      {/* Hero */}
      <section className="hero-minimal">
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '4px 10px', borderRadius: 999, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', marginBottom: 16 }}>
            <Sparkles size={13} color="#FFFFFF" />
            <span className="rrg-mono" style={{ fontSize: 11, color: '#D4D4D8' }}>
              {lang === 'ru' ? 'ROB RUN · ЛАУНЧЕР МОДОВ И РЕДУКСОВ' : 'ROB RUN · MODS & REDUX LAUNCHER'}
            </span>
          </div>

          <h1
            className="rrg-display"
            style={{
              fontSize: 'clamp(34px, 4.4vw, 56px)',
              fontWeight: 900,
              lineHeight: 1.02,
              margin: '0 0 16px',
            }}
          >
            ROB RUN <br />
            <span className="chrome-text">GRAPHICS</span>
          </h1>
          <p style={{ margin: '0 0 28px', maxWidth: 490, color: '#A1A1AA', fontSize: 15.5, lineHeight: 1.65 }}>
            {lang === 'ru'
              ? 'Десктопный лаунчер кастомизации ROB RUN: 80+ моделей и скинов, замена неба, ХП и броня по центру, конструктор прицела и оптимизация окружения.'
              : 'Desktop customization launcher for ROB RUN: 80+ models & skins, custom skybox, centered HUD, crosshair editor & FPS optimizations.'}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <a
              href="https://t.me/robrun_graphicsbot"
              target="_blank"
              rel="noreferrer"
              className="btn-white"
              style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8 }}
            >
              <Send size={15} /> {lang === 'ru' ? 'Получить доступ в боте' : 'Get Access in Bot'}
            </a>
            <button
              type="button"
              className="btn-ghost"
              onClick={() => document.getElementById('real-mods')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <Layers size={14} /> {lang === 'ru' ? 'Моды в лаунчере' : 'Included Mods'}
            </button>
            <button
              type="button"
              className="btn-ghost"
              onClick={() => document.getElementById('pricing-plans')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <CreditCard size={14} /> {lang === 'ru' ? 'Тарифы' : 'Pricing'}
            </button>
          </div>
        </div>

        <Infographic3D lang={lang} />
      </section>

      {/* Core App Architecture Highlights */}
      <section style={{ marginBottom: 56 }}>
        <div className="grid-4" style={{ gap: 14 }}>
          <div className="mono-card" style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <Shield size={18} color="#FFFFFF" />
            <div style={{ fontWeight: 700, fontSize: 14.5 }}>{lang === 'ru' ? 'Безопасно через Addressables' : 'Safe Addressables Cache'}</div>
            <p style={{ margin: 0, fontSize: 12.5, color: '#A1A1AA', lineHeight: 1.5 }}>
              {lang === 'ru' ? 'Оригинальные файлы Steam не трогаются. Полный сброс в ванилу за 1 клик.' : 'Original Steam files untouched. 1-click reset back to vanilla.'}
            </p>
          </div>
          <div className="mono-card" style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <Zap size={18} color="#FFFFFF" />
            <div style={{ fontWeight: 700, fontSize: 14.5 }}>{lang === 'ru' ? 'Мгновенный кэш-запуск' : 'Instant Cached Launch'}</div>
            <p style={{ margin: 0, fontSize: 12.5, color: '#A1A1AA', lineHeight: 1.5 }}>
              {lang === 'ru' ? 'Готовые профили переподключаются за долю секунды без повторной сборки.' : 'Pre-built profiles launch in under a second.'}
            </p>
          </div>
          <div className="mono-card" style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <Layers size={18} color="#FFFFFF" />
            <div style={{ fontWeight: 700, fontSize: 14.5 }}>{lang === 'ru' ? 'Модульный конструктор' : 'Modular Catalog'}</div>
            <p style={{ margin: 0, fontSize: 12.5, color: '#A1A1AA', lineHeight: 1.5 }}>
              {lang === 'ru' ? 'Включай отдельно одежду, сумки, машины, лица, прицел, HUD и небо.' : 'Mix & match outfits, bags, cars, heads, HUD, crosshairs & skyboxes.'}
            </p>
          </div>
          <div className="mono-card" style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <Send size={18} color="#FFFFFF" />
            <div style={{ fontWeight: 700, fontSize: 14.5 }}>{lang === 'ru' ? 'Синхронизация и поддержка' : 'Live Sync & Support'}</div>
            <p style={{ margin: 0, fontSize: 12.5, color: '#A1A1AA', lineHeight: 1.5 }}>
              {lang === 'ru' ? 'Авторизация, новые редуксы и прямой чат поддержки через @robrun_graphicsbot.' : 'Auth, live catalog updates & support via @robrun_graphicsbot.'}
            </p>
          </div>
        </div>
      </section>

      {/* Real Showcase From App */}
      <section id="real-mods" style={{ marginBottom: 56 }}>
        <div style={{ marginBottom: 18 }}>
          <div className="rrg-mono" style={{ fontSize: 11, color: '#71717A' }}>CATALOG PREVIEW</div>
          <h2 className="section-title" style={{ marginTop: 4, marginBottom: 4 }}>
            {lang === 'ru' ? 'Что уже доступно в приложении' : 'Available Inside the App'}
          </h2>
          <p className="section-sub">
            {lang === 'ru'
              ? 'Реальные превью моделей, скинов и модификаций из каталога ROB RUN GRAPHICS.'
              : 'Real previews of models, skins & visual mods directly from ROB RUN GRAPHICS.'}
          </p>
        </div>
        <div className="grid-4" style={{ gap: 14 }}>
          {REAL_SHOWCASE.map((item) => (
            <div key={item.id} className="mono-card" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ height: 150, borderRadius: 10, background: 'radial-gradient(circle, rgba(255,255,255,0.06) 0%, rgba(15,16,20,0.9) 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                <img src={item.img} alt={item.title} style={{ maxHeight: '88%', maxWidth: '88%', objectFit: 'contain' }} />
              </div>
              <div>
                <div style={{ fontSize: 11, color: '#71717A', marginBottom: 2 }}>{item.tag}</div>
                <div style={{ fontWeight: 700, fontSize: 13.5, color: '#F4F4F5' }}>{item.title}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Before / After Slider */}
      <section style={{ marginBottom: 56 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 16, flexWrap: 'wrap', gap: 12 }}>
          <div>
            <div className="rrg-mono" style={{ fontSize: 11, color: '#71717A' }}>IN-GAME VISUALS</div>
            <h2 className="section-title" style={{ marginBottom: 4, marginTop: 4 }}>
              {lang === 'ru' ? 'Сравнение графики (До / После)' : 'Graphics Comparison (Before / After)'}
            </h2>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span className="rrg-mono" style={{ fontSize: 11.5, color: '#A1A1AA' }}>{sliderPct}%</span>
            <input
              type="range"
              min={4}
              max={96}
              value={sliderPct}
              onChange={(e) => setSliderPct(Number(e.target.value))}
              style={{ width: 140, accentColor: '#FFFFFF', cursor: 'ew-resize' }}
              aria-label="Compare slider position"
            />
          </div>
        </div>
        <div
          ref={compareRef}
          onMouseMove={(e) => { if (e.buttons === 1) handleSliderMove(e.clientX); }}
          onClick={(e) => handleSliderMove(e.clientX)}
          style={{
            position: 'relative',
            borderRadius: 16,
            overflow: 'hidden',
            border: '1px solid rgba(255,255,255,0.1)',
            height: 400,
            cursor: 'ew-resize',
            userSelect: 'none',
            background: '#09090B',
          }}
        >
          <img src="./assets/game/gameplay-after.png" alt="After RRG" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', inset: 0, clipPath: `polygon(0 0, ${sliderPct}% 0, ${sliderPct}% 100%, 0 100%)` }}>
            <img src="./assets/game/gameplay-before.png" alt="Before Vanilla" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div style={{ position: 'absolute', top: 0, bottom: 0, left: `${sliderPct}%`, width: 2, background: '#fff', pointerEvents: 'none' }} />
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing-plans" style={{ marginBottom: 40 }}>
        <div style={{ marginBottom: 22 }}>
          <h2 className="section-title">{lang === 'ru' ? 'Тарифные планы PRO' : 'PRO Subscription Plans'}</h2>
          <p className="section-sub">
            {lang === 'ru'
              ? 'Оформление и моментальная выдача доступа через Telegram-бота @robrun_graphicsbot.'
              : 'Instant purchase and automatic activation via @robrun_graphicsbot.'}
          </p>
        </div>

        <div className="grid-3" style={{ alignItems: 'stretch' }}>
          {tiers.map((tier) => (
            <div
              key={tier.id}
              className="mono-card"
              style={{
                padding: 24,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                border: tier.highlight ? '1px solid rgba(255,255,255,0.35)' : undefined,
                gap: 20,
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                  <span style={{ fontWeight: 700, fontSize: 16 }}>{tier.name}</span>
                  <span className={`status-pill ${tier.highlight ? 'pill-inverted' : 'pill-mono'}`}>{tier.badge}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 18 }}>
                  <span className="rrg-display" style={{ fontSize: 34, fontWeight: 800, color: '#FFFFFF' }}>{tier.price}</span>
                  <span style={{ fontSize: 13, color: '#71717A' }}>{tier.period}</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {tier.features.map((feat, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: 9, fontSize: 13, color: '#D4D4D8' }}>
                      <Check size={14} color="#FFFFFF" style={{ marginTop: 3, flexShrink: 0 }} />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  const tid = tier.id === 'pro' ? 'pro_30' : tier.id;
                  setCheckoutTier({ id: tid, name: tier.name, price: tier.price });
                  setPayErr('');
                }}
                className={tier.highlight ? 'btn-white' : 'btn-ghost'}
                style={{ width: '100%', justifyContent: 'center', display: 'inline-flex', alignItems: 'center' }}
              >
                {lang === 'ru' ? 'Оформить на сайте' : 'Checkout'}
              </button>
            </div>
          ))}
        </div>
      </section>

      {checkoutTier && (
        <div className="modal-backdrop" onClick={() => setCheckoutTier(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 999, padding: 20 }}>
          <form className="modal-panel" onSubmit={handleWebPay} onClick={(e) => e.stopPropagation()} style={{ width: '100%', maxWidth: 420, background: '#111216', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 14, padding: 24, color: '#fff', display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0, fontSize: 17 }}>{checkoutTier.name} — {checkoutTier.price}</h3>
              <button type="button" onClick={() => setCheckoutTier(null)} style={{ background: 'rgba(255,255,255,0.08)', color: '#fff', border: 'none', borderRadius: 8, padding: '5px 10px', cursor: 'pointer' }}>✕</button>
            </div>
            <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, color: '#d4d4d8' }}>
              <span>{lang === 'ru' ? 'Ваш Telegram ID или @username (для привязки подписки):' : 'Your Telegram ID or @username:'}</span>
              <input
                required
                value={tgInput}
                onChange={(e) => setTgInput(e.target.value)}
                placeholder="например 568851472 или @username"
                style={{ padding: '10px 12px', borderRadius: 8, border: '1px solid rgba(255,255,255,0.16)', background: '#181a20', color: '#fff', fontSize: 14 }}
              />
            </label>
            {payErr && <div style={{ fontSize: 12.5, color: '#f87171' }}>{payErr}</div>}
            <button type="submit" disabled={payBusy} className="btn-white" style={{ width: '100%', justifyContent: 'center', padding: '11px 16px', fontWeight: 700 }}>
              {payBusy ? 'Создаём счёт…' : `Перейти к оплате (${checkoutTier.price})`}
            </button>
            <div style={{ fontSize: 11.5, color: '#71717a', textAlign: 'center' }}>
              Оплата проходит через защищённый шлюз Platega.io (СБП / Карты)
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
