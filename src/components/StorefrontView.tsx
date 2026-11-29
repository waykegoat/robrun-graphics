import React, { useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  CreditCard,
  Download,
  Layers,
  ShieldCheck,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { Lang } from '../i18n';
import { dataClient, ModRecord } from '../services/dataClient';
import { PRICING_TIERS } from '../tokensData';
import { copyText } from '../utils/exportHelpers';

interface StorefrontViewProps {
  lang: Lang;
  mods: ModRecord[];
  onNavigate: (tab: 'catalog' | 'cabinet' | 'admin' | 'brand') => void;
  onNotify: (msg: string) => void;
  onKeyIssued: (code: string) => void;
  onRefresh: () => void;
}

export const StorefrontView: React.FC<StorefrontViewProps> = ({
  lang,
  mods,
  onNavigate,
  onNotify,
  onKeyIssued,
  onRefresh,
}) => {
  const [sliderPct, setSliderPct] = useState(50);
  const compareRef = useRef<HTMLDivElement>(null);
  const [checkoutPlan, setCheckoutPlan] = useState<'PRO_MONTH' | 'SYNDICATE_LIFETIME' | null>(null);
  const [buyerName, setBuyerName] = useState('Runner77');
  const [payMethod, setPayMethod] = useState('Card / SBP');
  const [issuedCode, setIssuedCode] = useState<string | null>(null);
  const [isBusy, setIsBusy] = useState(false);

  const handleSliderMove = (clientX: number) => {
    if (!compareRef.current) return;
    const rect = compareRef.current.getBoundingClientRect();
    const pct = Math.min(96, Math.max(4, ((clientX - rect.left) / rect.width) * 100));
    setSliderPct(pct);
  };

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkoutPlan) return;
    setIsBusy(true);
    try {
      const res = await dataClient.checkoutOrder(buyerName || 'Runner', checkoutPlan, payMethod);
      setIssuedCode(res.licenseCode);
      onKeyIssued(res.licenseCode);
      onRefresh();
      onNotify(
        lang === 'ru'
          ? `Заказ ${res.order.id} оплачен! Ключ выпущен.`
          : `Order ${res.order.id} paid! License key issued.`
      );
    } finally {
      setIsBusy(false);
    }
  };

  const tiers = PRICING_TIERS(lang);
  const featured = mods.slice(0, 4);

  return (
    <div>
      {/* Monochrome Noir Hero */}
      <section className="hero-noir">
        <img src="./assets/noir/keyart-noir-harbor-heist.png" alt="ROB RUN GRAPHICS" className="hero-noir-bg" />
        <div className="hero-noir-scrim" />

        <div className="hero-noir-body">
          <div>
            <span className="status-pill pill-mono" style={{ marginBottom: 18 }}>
              <ShieldCheck size={12} />{' '}
              {lang === 'ru'
                ? 'КОММЕРЧЕСКИЙ SAAS ДЛЯ ROB RUN • v2.4'
                : 'COMMERCIAL SAAS FOR ROB RUN • v2.4'}
            </span>
            <h1 className="rrg-display" style={{ fontSize: 'clamp(34px, 4.5vw, 60px)', fontWeight: 900, lineHeight: 0.98, margin: '0 0 16px' }}>
              ROB RUN <br />
              <span className="chrome-text">GRAPHICS</span>
            </h1>
            <p style={{ margin: '0 0 26px', maxWidth: 560, color: '#D4D4D8', fontSize: 15.5, lineHeight: 1.65 }}>
              {lang === 'ru'
                ? 'Платформа модульной кастомизации ROB RUN: редуксы освещения, тактический HUD, прицелы и оптимизация FPS в два клика с автобэкапом файлов Steam.'
                : 'Modular customization platform for ROB RUN: lighting Redux presets, minimal tactical HUD, static crosshairs & FPS boost with automatic Steam file backup.'}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <button type="button" className="btn-white" onClick={() => onNavigate('catalog')}>
                <Layers size={15} /> {lang === 'ru' ? 'Каталог сборок' : 'Browse Catalog'}
              </button>
              <button type="button" className="btn-ghost" onClick={() => onNavigate('cabinet')}>
                <Download size={15} /> {lang === 'ru' ? 'Лаунчер и ключи' : 'Launcher & Keys'}
              </button>
            </div>
          </div>

          <div
            style={{
              justifySelf: 'end',
              width: 'min(290px, 100%)',
              background: 'rgba(10,11,14,0.78)',
              border: '1px solid rgba(255,255,255,0.16)',
              borderRadius: 18,
              padding: 18,
              textAlign: 'center',
              backdropFilter: 'blur(12px)',
            }}
          >
            <img
              src="./assets/noir/keyart-chrome-stealth-emblem.png"
              alt="RRG Chrome Emblem"
              style={{ width: '100%', aspectRatio: '1', objectFit: 'cover', borderRadius: 12, marginBottom: 12 }}
            />
            <div className="rrg-mono" style={{ fontSize: 11, color: '#A1A1AA', letterSpacing: '0.1em' }}>
              NOIR ENGINE // STEAM SAFE
            </div>
          </div>
        </div>

        <div className="hero-stats-bar">
          {[
            { l: lang === 'ru' ? 'Активных игроков' : 'Active Runners', v: '2,480+' },
            { l: lang === 'ru' ? 'Сборок в каталоге' : 'Catalog Packs', v: `${mods.length} packs` },
            { l: lang === 'ru' ? 'Прирост FPS' : 'Avg FPS Gain', v: '+18 to +45' },
            { l: lang === 'ru' ? 'Безопасность Steam' : 'Integrity Check', v: '100% Clean' },
          ].map((st) => (
            <div key={st.l} className="hero-stat-cell">
              <div className="rrg-mono" style={{ fontSize: 11, color: '#71717A', marginBottom: 4 }}>{st.l}</div>
              <div className="rrg-display" style={{ fontSize: 17, fontWeight: 800, color: '#FFFFFF' }}>{st.v}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Visual Transformation Showcase (Before / After Slider) */}
      <section style={{ marginBottom: 44 }}>
        <div className="grid-2" style={{ alignItems: 'center', gap: 30 }}>
          <div>
            <span className="status-pill pill-mono" style={{ marginBottom: 12 }}>
              01 // WIREFRAME TO NOIR REDUX
            </span>
            <h2 className="section-title">
              {lang === 'ru' ? 'Разница видна с первого кадра' : 'Visual difference on frame one'}
            </h2>
            <p className="section-sub" style={{ marginBottom: 20 }}>
              {lang === 'ru'
                ? 'Сравнивайте стандартную графику ROB RUN и авторские монохромные / контрастные сборки прямо перед установкой.'
                : 'Compare vanilla ROB RUN rendering against curated contrast & reflection overhauls before installing.'}
            </p>
            <img
              src="./assets/noir/keyart-wireframe-to-noir-split.png"
              alt="Wireframe Split"
              style={{
                width: '100%',
                borderRadius: 14,
                border: '1px solid rgba(255,255,255,0.14)',
                marginBottom: 14,
              }}
            />
          </div>

          <div>
            <div
              ref={compareRef}
              className="compare-container"
              onMouseMove={(e) => {
                if (e.buttons === 1) handleSliderMove(e.clientX);
              }}
              onClick={(e) => handleSliderMove(e.clientX)}
              onTouchMove={(e) => {
                if (e.touches[0]) handleSliderMove(e.touches[0].clientX);
              }}
            >
              <img src="./assets/generated/redux-after.png" alt="After Overhaul" />
              <div style={{ position: 'absolute', inset: 0, clipPath: `inset(0 ${100 - sliderPct}% 0 0)` }}>
                <img src="./assets/generated/redux-before.png" alt="Vanilla" />
              </div>

              <span className="status-pill pill-mono" style={{ position: 'absolute', top: 14, left: 14, zIndex: 4, background: 'rgba(5,5,7,0.85)' }}>
                VANILLA
              </span>
              <span className="status-pill pill-inverted" style={{ position: 'absolute', top: 14, right: 14, zIndex: 4 }}>
                RRG REDUX
              </span>

              <div className="compare-divider" style={{ left: `${sliderPct}%` }}>
                <div className="compare-knob">
                  <SlidersHorizontal size={17} />
                </div>
              </div>
            </div>

            <div style={{ marginTop: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="rrg-mono" style={{ fontSize: 11, color: '#71717A' }}>
                {lang === 'ru' ? 'Перетащите ползунок сравнения' : 'Drag slider to compare'}
              </span>
              <input
                type="range"
                min={4}
                max={96}
                value={Math.round(sliderPct)}
                onChange={(e) => setSliderPct(Number(e.target.value))}
                style={{ width: 150, accentColor: '#FFFFFF' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Catalog Strip */}
      <section style={{ marginBottom: 44 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18, flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h2 className="section-title" style={{ marginBottom: 4 }}>
              {lang === 'ru' ? 'Популярные сборки каталога' : 'Featured Catalog Packs'}
            </h2>
            <div style={{ fontSize: 13.5, color: '#71717A' }}>
              {lang === 'ru'
                ? 'Синхронизируется с админ-панелью в реальном времени'
                : 'Synced live with Admin Console inventory'}
            </div>
          </div>
          <button type="button" className="btn-ghost" onClick={() => onNavigate('catalog')}>
            {lang === 'ru' ? 'Все моды' : 'All Mods'} <ArrowRight size={14} />
          </button>
        </div>

        <div className="grid-4">
          {featured.map((mod) => (
            <div key={mod.id} className="mono-card" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              <div style={{ position: 'relative', height: 145 }}>
                <img src={mod.thumbnail} alt={mod.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <span
                  className={`status-pill ${mod.tier === 'PRO' ? 'pill-inverted' : 'pill-mono'}`}
                  style={{ position: 'absolute', top: 10, left: 10 }}
                >
                  {mod.tier}
                </span>
                <span
                  className="status-pill pill-green"
                  style={{ position: 'absolute', bottom: 10, right: 10, background: 'rgba(5,5,7,0.88)' }}
                >
                  {mod.fpsDelta}
                </span>
              </div>
              <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 15, color: '#FFFFFF' }}>{mod.title}</div>
                <div style={{ fontSize: 12.5, color: '#A1A1AA', lineHeight: 1.5, flex: 1 }}>
                  {lang === 'ru' ? mod.descRu : mod.descEn}
                </div>
                <div className="rrg-mono" style={{ fontSize: 11, color: '#71717A', display: 'flex', justifyContent: 'space-between', paddingTop: 6, borderTop: '1px solid rgba(255,255,255,0.07)' }}>
                  <span>{mod.version}</span>
                  <span>↓ {mod.downloads.toLocaleString()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Commercial Subscription Pricing */}
      <section>
        <div className="section-header">
          <span className="status-pill pill-mono" style={{ marginBottom: 10 }}>02 // ACCESS PLANS</span>
          <h2 className="section-title">{lang === 'ru' ? 'Тарифы и доступ' : 'Commercial Pricing'}</h2>
        </div>

        <div className="grid-3">
          {tiers.map((tier) => {
            const isFree = tier.id === 'free';
            const planCode: 'PRO_MONTH' | 'SYNDICATE_LIFETIME' =
              tier.id === 'lifetime' ? 'SYNDICATE_LIFETIME' : 'PRO_MONTH';
            return (
              <div
                key={tier.id}
                className="mono-card"
                style={{
                  padding: 24,
                  borderColor: tier.highlight ? '#FFFFFF' : undefined,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 20,
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                    <span style={{ fontWeight: 800, fontSize: 18 }}>{tier.name}</span>
                    <span className={`status-pill ${tier.highlight ? 'pill-inverted' : 'pill-mono'}`}>
                      {tier.badge}
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 18 }}>
                    <span className="rrg-display" style={{ fontSize: 34, fontWeight: 900 }}>{tier.price}</span>
                    <span style={{ fontSize: 13, color: '#71717A' }}>{tier.period}</span>
                  </div>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 10 }}>
                    {tier.features.map((feat, idx) => (
                      <li key={idx} style={{ display: 'flex', gap: 9, fontSize: 13.5, color: '#D4D4D8', alignItems: 'flex-start' }}>
                        <Check size={15} color="#FFFFFF" style={{ flexShrink: 0, marginTop: 3 }} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {isFree ? (
                  <button type="button" className="btn-ghost" style={{ width: '100%' }} onClick={() => onNavigate('catalog')}>
                    {lang === 'ru' ? 'Открыть бесплатные паки' : 'Open Free Packs'}
                  </button>
                ) : (
                  <button
                    type="button"
                    className={tier.highlight ? 'btn-white' : 'btn-ghost'}
                    style={{ width: '100%' }}
                    onClick={() => {
                      setIssuedCode(null);
                      setCheckoutPlan(planCode);
                    }}
                  >
                    <CreditCard size={15} /> {lang === 'ru' ? 'Оформить и получить ключ' : 'Checkout & Issue Key'}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Checkout Modal */}
      {checkoutPlan && (
        <div className="modal-backdrop" onClick={() => setCheckoutPlan(null)}>
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
              <div className="rrg-display" style={{ fontSize: 20, fontWeight: 800 }}>
                {lang === 'ru' ? 'Оформление доступа' : 'Commercial Checkout'}
              </div>
              <button type="button" className="btn-ghost" style={{ padding: 7 }} onClick={() => setCheckoutPlan(null)}>
                <X size={16} />
              </button>
            </div>

            {!issuedCode ? (
              <form onSubmit={handleCheckout} style={{ display: 'grid', gap: 14 }}>
                <div style={{ padding: 14, borderRadius: 10, background: '#07080A', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <div className="rrg-mono" style={{ fontSize: 11, color: '#71717A' }}>PLAN</div>
                  <div style={{ fontWeight: 700, fontSize: 16, marginTop: 4 }}>
                    {checkoutPlan === 'SYNDICATE_LIFETIME' ? 'Looty Lifetime — 1 490 ₽ / $19.99' : 'Syndicate PRO — 349 ₽ / $4.99'}
                  </div>
                </div>

                <div>
                  <label className="rrg-mono" style={{ display: 'block', fontSize: 11, color: '#A1A1AA', marginBottom: 6 }}>
                    {lang === 'ru' ? 'Никнейм / Discord' : 'Username / Discord'}
                  </label>
                  <input className="mono-input" value={buyerName} onChange={(e) => setBuyerName(e.target.value)} required />
                </div>

                <div>
                  <label className="rrg-mono" style={{ display: 'block', fontSize: 11, color: '#A1A1AA', marginBottom: 6 }}>
                    {lang === 'ru' ? 'Способ оплаты (тестовый шлюз)' : 'Payment Gateway (Demo Checkout)'}
                  </label>
                  <select className="mono-select" value={payMethod} onChange={(e) => setPayMethod(e.target.value)}>
                    <option value="Card / SBP">Банковская карта / СБП</option>
                    <option value="Crypto USDT">Crypto (USDT TRC20)</option>
                    <option value="Stripe / Visa">Stripe / Visa / Mastercard</option>
                  </select>
                </div>

                <button type="submit" className="btn-white" disabled={isBusy} style={{ marginTop: 6 }}>
                  {isBusy ? '...' : lang === 'ru' ? 'Оплатить и сгенерировать ключ' : 'Complete Test Payment'}
                </button>
              </form>
            ) : (
              <div style={{ display: 'grid', gap: 16 }}>
                <div className="status-pill pill-green" style={{ justifySelf: 'start' }}>
                  <Check size={13} /> {lang === 'ru' ? 'ОПЛАТА ПОДТВЕРЖДЕНА' : 'PAYMENT CONFIRMED'}
                </div>
                <div style={{ fontSize: 14, color: '#D4D4D8' }}>
                  {lang === 'ru'
                    ? 'Ваш лицензионный ключ создан и сохранён в базе. Активируйте его в Личном кабинете:'
                    : 'Your license key is created and persisted in the database. Redeem it in Client Cabinet:'}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, padding: 14, background: '#050507', border: '1px solid rgba(255,255,255,0.25)', borderRadius: 10 }}>
                  <span className="rrg-mono" style={{ fontSize: 17, fontWeight: 700 }}>{issuedCode}</span>
                  <button
                    type="button"
                    className="btn-ghost"
                    onClick={() => {
                      copyText(issuedCode);
                      onNotify(lang === 'ru' ? 'Ключ скопирован' : 'Key copied');
                    }}
                  >
                    <Copy size={14} /> Copy
                  </button>
                </div>
                <button
                  type="button"
                  className="btn-white"
                  onClick={() => {
                    setCheckoutPlan(null);
                    onNavigate('cabinet');
                  }}
                >
                  {lang === 'ru' ? 'Перейти в Кабинет и активировать' : 'Go to Cabinet & Activate'}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
