import React, { useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  CreditCard,
  Layers,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { Lang } from '../i18n';
import { dataClient } from '../services/dataClient';
import { PRICING_TIERS } from '../tokensData';
import { copyText } from '../utils/exportHelpers';
import { Infographic3D } from './Infographic3D';

interface StorefrontViewProps {
  lang: Lang;
  onNavigate: (tab: 'catalog' | 'cabinet' | 'admin') => void;
  onNotify: (msg: string) => void;
  onKeyIssued: (code: string) => void;
  onRefresh: () => void;
}

export const StorefrontView: React.FC<StorefrontViewProps> = ({
  lang,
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
          : `Order ${res.order.id} paid! Key issued.`
      );
    } finally {
      setIsBusy(false);
    }
  };

  const tiers = PRICING_TIERS(lang);

  return (
    <div>
      {/* Minimalist Hero + Interactive 3D Stack Infographic */}
      <section className="hero-minimal">
        <div>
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
          <p style={{ margin: '0 0 28px', maxWidth: 480, color: '#A1A1AA', fontSize: 15.5, lineHeight: 1.65 }}>
            {lang === 'ru'
              ? 'Чистая кастомизация ROB RUN в два клика: нуар-редуксы, прицелы, минималистичный HUD и стабильный прирост FPS.'
              : 'Minimalist ROB RUN customization in two clicks: noir lighting Redux, static reticles, clean HUD & measurable FPS gains.'}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <button type="button" className="btn-white" onClick={() => onNavigate('catalog')}>
              <Layers size={15} /> {lang === 'ru' ? 'Открыть каталог' : 'Browse Catalog'}
            </button>
            <button type="button" className="btn-ghost" onClick={() => onNavigate('cabinet')}>
              {lang === 'ru' ? 'Лаунчер и ключи' : 'Launcher & Keys'} <ArrowRight size={14} />
            </button>
          </div>
        </div>

        {/* Interactive 3D Infographic */}
        <Infographic3D lang={lang} />
      </section>

      {/* Clean Centered Before / After Slider */}
      <section style={{ marginBottom: 56 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 16, flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h2 className="section-title" style={{ marginBottom: 4 }}>
              {lang === 'ru' ? 'До и после установки' : 'Before & After'}
            </h2>
            <p className="section-sub">
              {lang === 'ru'
                ? 'Сравнение стандартного рендера и сборки RRG Noir Redux.'
                : 'Vanilla rendering vs RRG Noir Redux lighting & reflections.'}
            </p>
          </div>
          <input
            type="range"
            min={4}
            max={96}
            value={Math.round(sliderPct)}
            onChange={(e) => setSliderPct(Number(e.target.value))}
            aria-label="Compare slider"
            style={{ width: 160, accentColor: '#FFFFFF' }}
          />
        </div>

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
          <img src="./assets/generated/redux-after.png" alt="After" />
          <div style={{ position: 'absolute', inset: 0, clipPath: `inset(0 ${100 - sliderPct}% 0 0)` }}>
            <img src="./assets/generated/redux-before.png" alt="Before" />
          </div>

          <span className="status-pill pill-mono" style={{ position: 'absolute', top: 14, left: 14, zIndex: 4, background: 'rgba(5,5,7,0.86)' }}>
            VANILLA
          </span>
          <span className="status-pill pill-inverted" style={{ position: 'absolute', top: 14, right: 14, zIndex: 4 }}>
            RRG REDUX
          </span>

          <div className="compare-divider" style={{ left: `${sliderPct}%` }}>
            <div className="compare-knob">
              <SlidersHorizontal size={16} />
            </div>
          </div>
        </div>
      </section>

      {/* Minimalist Pricing Cards */}
      <section>
        <div className="section-header">
          <h2 className="section-title">{lang === 'ru' ? 'Тарифы' : 'Plans'}</h2>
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
                  borderColor: tier.highlight ? 'rgba(255,255,255,0.45)' : undefined,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 20,
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                    <span style={{ fontWeight: 700, fontSize: 17 }}>{tier.name}</span>
                    <span className={`status-pill ${tier.highlight ? 'pill-inverted' : 'pill-mono'}`}>
                      {tier.badge}
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 18 }}>
                    <span className="rrg-display" style={{ fontSize: 32, fontWeight: 900 }}>{tier.price}</span>
                    <span style={{ fontSize: 13, color: '#71717A' }}>{tier.period}</span>
                  </div>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 9 }}>
                    {tier.features.slice(0, 3).map((feat, idx) => (
                      <li key={idx} style={{ display: 'flex', gap: 9, fontSize: 13, color: '#A1A1AA', alignItems: 'flex-start' }}>
                        <Check size={14} color="#FFFFFF" style={{ flexShrink: 0, marginTop: 3 }} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {isFree ? (
                  <button type="button" className="btn-ghost" style={{ width: '100%' }} onClick={() => onNavigate('catalog')}>
                    {lang === 'ru' ? 'Перейти в каталог' : 'Open Catalog'}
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
                    <CreditCard size={14} /> {lang === 'ru' ? 'Оформить' : 'Select'}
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
              <div className="rrg-display" style={{ fontSize: 19, fontWeight: 800 }}>
                {lang === 'ru' ? 'Оформление доступа' : 'Checkout'}
              </div>
              <button type="button" className="btn-ghost" style={{ padding: 7 }} onClick={() => setCheckoutPlan(null)}>
                <X size={16} />
              </button>
            </div>

            {!issuedCode ? (
              <form onSubmit={handleCheckout} style={{ display: 'grid', gap: 14 }}>
                <div style={{ padding: 14, borderRadius: 10, background: '#07080A', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <div className="rrg-mono" style={{ fontSize: 11, color: '#71717A' }}>PLAN</div>
                  <div style={{ fontWeight: 700, fontSize: 15, marginTop: 4 }}>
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
                    {lang === 'ru' ? 'Способ оплаты' : 'Payment Gateway'}
                  </label>
                  <select className="mono-select" value={payMethod} onChange={(e) => setPayMethod(e.target.value)}>
                    <option value="Card / SBP">Банковская карта / СБП</option>
                    <option value="Crypto USDT">Crypto (USDT TRC20)</option>
                    <option value="Stripe / Visa">Stripe / Visa</option>
                  </select>
                </div>

                <button type="submit" className="btn-white" disabled={isBusy} style={{ marginTop: 6 }}>
                  {isBusy ? '...' : lang === 'ru' ? 'Оплатить и получить ключ' : 'Pay & Get Key'}
                </button>
              </form>
            ) : (
              <div style={{ display: 'grid', gap: 16 }}>
                <div className="status-pill pill-green" style={{ justifySelf: 'start' }}>
                  <Check size={13} /> {lang === 'ru' ? 'КЛЮЧ ВЫПУЩЕН' : 'KEY ISSUED'}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, padding: 14, background: '#050507', border: '1px solid rgba(255,255,255,0.22)', borderRadius: 10 }}>
                  <span className="rrg-mono" style={{ fontSize: 16, fontWeight: 700 }}>{issuedCode}</span>
                  <button
                    type="button"
                    className="btn-ghost"
                    onClick={() => {
                      copyText(issuedCode);
                      onNotify(lang === 'ru' ? 'Ключ скопирован' : 'Key copied');
                    }}
                  >
                    <Copy size={14} />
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
                  {lang === 'ru' ? 'Активировать в Профиле' : 'Activate in Profile'}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
