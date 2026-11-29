import React, { useRef, useState, useEffect } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  Download,
  KeyRound,
  Layers,
  Shield,
  SlidersHorizontal,
  Sparkles,
  Terminal,
  User,
  X,
  Zap,
} from 'lucide-react';
import { Lang } from '../i18n';
import { dataClient, UserRecord } from '../services/dataClient';
import { PRICING_TIERS } from '../tokensData';
import { copyText } from '../utils/exportHelpers';
import { Infographic3D } from './Infographic3D';

interface StorefrontViewProps {
  lang: Lang;
  currentUser: UserRecord | null;
  onNavigate: (tab: 'catalog' | 'cabinet' | 'admin') => void;
  onNotify: (msg: string) => void;
  onKeyIssued: (code: string) => void;
  onPlanUpgraded: (plan: 'FREE' | 'PRO' | 'LIFETIME') => void;
  onRefresh: () => void;
}

export const StorefrontView: React.FC<StorefrontViewProps> = ({
  lang,
  currentUser,
  onNavigate,
  onNotify,
  onKeyIssued,
  onPlanUpgraded,
  onRefresh,
}) => {
  const [sliderPct, setSliderPct] = useState(50);
  const compareRef = useRef<HTMLDivElement>(null);
  const [checkoutPlan, setCheckoutPlan] = useState<'PRO_MONTH' | 'SYNDICATE_LIFETIME' | null>(null);
  const [buyerName, setBuyerName] = useState(currentUser?.username || 'Runner77');
  const [payMethod, setPayMethod] = useState('Card / SBP');
  const [issuedCode, setIssuedCode] = useState<string | null>(null);
  const [isAutoActivated, setIsAutoActivated] = useState(false);
  const [isBusy, setIsBusy] = useState(false);

  useEffect(() => {
    if (currentUser?.username) {
      setBuyerName(currentUser.username);
    }
  }, [currentUser]);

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
      const autoActivate = Boolean(currentUser);
      const res = await dataClient.checkoutOrder(
        buyerName || 'Runner',
        checkoutPlan,
        payMethod,
        autoActivate,
        currentUser?.hwid || 'HWID-CLIENT-DEFAULT'
      );
      setIssuedCode(res.licenseCode);
      setIsAutoActivated(res.autoActivated);
      onKeyIssued(res.licenseCode);
      if (res.autoActivated && res.plan) {
        onPlanUpgraded(res.plan);
      }
      onRefresh();
      onNotify(
        lang === 'ru'
          ? `Заказ ${res.order.id} оплачен! ${autoActivate ? 'Тариф привязан к профилю.' : 'Ключ выпущен.'}`
          : `Order ${res.order.id} paid! ${autoActivate ? 'Plan bound to your profile.' : 'Key issued.'}`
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
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '4px 10px', borderRadius: 999, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', marginBottom: 16 }}>
            <Sparkles size={13} color="#FFFFFF" />
            <span className="rrg-mono" style={{ fontSize: 11, color: '#D4D4D8' }}>
              {lang === 'ru' ? 'ROB RUN SEASON 2 • МОНОХРОМНЫЙ РЕДАКС' : 'ROB RUN SEASON 2 • NOIR GRAPHICS SUITE'}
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
          <p style={{ margin: '0 0 28px', maxWidth: 480, color: '#A1A1AA', fontSize: 15.5, lineHeight: 1.65 }}>
            {lang === 'ru'
              ? 'Чистая кастомизация ROB RUN в два клика: нуар-редуксы, прицелы, минималистичный HUD и стабильный прирост FPS без бана.'
              : 'Minimalist ROB RUN customization in two clicks: noir lighting Redux, static reticles, clean HUD & measurable FPS gains.'}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <button type="button" className="btn-white" onClick={() => onNavigate('catalog')}>
              <Layers size={15} /> {lang === 'ru' ? 'Каталог сборок' : 'Browse Catalog'}
            </button>
            <button
              type="button"
              className="btn-ghost"
              onClick={() => {
                const el = document.getElementById('pricing-plans');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <CreditCard size={14} /> {lang === 'ru' ? 'Выбрать тариф' : 'Pricing Plans'}
            </button>
            <button type="button" className="btn-ghost" onClick={() => onNavigate('cabinet')}>
              {currentUser ? currentUser.username : lang === 'ru' ? 'Личный кабинет' : 'Cabinet'} <ArrowRight size={14} />
            </button>
          </div>
        </div>

        {/* Interactive 3D Infographic */}
        <Infographic3D lang={lang} />
      </section>

      {/* 4-Step User Journey Onboarding Pipeline */}
      <section style={{ marginBottom: 56 }}>
        <div style={{ marginBottom: 20 }}>
          <div className="rrg-mono" style={{ fontSize: 11, color: '#71717A', letterSpacing: '0.05em' }}>
            {lang === 'ru' ? 'АЛГОРИТМ РАБОТЫ' : 'USER JOURNEY PIPELINE'}
          </div>
          <h2 className="section-title" style={{ fontSize: 22, marginTop: 4 }}>
            {lang === 'ru' ? 'Как устроен процесс от выбора до запуска' : 'From Selection to Launch in 4 Steps'}
          </h2>
        </div>

        <div className="grid-4" style={{ gap: 14 }}>
          <div className="mono-card" style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="rrg-mono" style={{ fontSize: 12, fontWeight: 700, color: '#71717A' }}>01 / BROWSE</span>
              <Layers size={16} color="#A1A1AA" />
            </div>
            <div style={{ fontWeight: 700, fontSize: 15 }}>{lang === 'ru' ? 'Каталог сборок' : 'Explore Catalog'}</div>
            <p style={{ margin: 0, fontSize: 12.5, color: '#A1A1AA', lineHeight: 1.5 }}>
              {lang === 'ru'
                ? 'Смотрите скриншоты «До/После», замер прироста FPS (+18..+45) и выбирайте нужные моды.'
                : 'Inspect before/after renders, verified FPS boosts and pick the exact mods you need.'}
            </p>
          </div>

          <div className="mono-card" style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="rrg-mono" style={{ fontSize: 12, fontWeight: 700, color: '#71717A' }}>02 / SELECT</span>
              <CreditCard size={16} color="#A1A1AA" />
            </div>
            <div style={{ fontWeight: 700, fontSize: 15 }}>{lang === 'ru' ? 'Быстрая оплата' : 'Instant Checkout'}</div>
            <p style={{ margin: 0, fontSize: 12.5, color: '#A1A1AA', lineHeight: 1.5 }}>
              {lang === 'ru'
                ? 'Выберите подписку на месяц или навсегда. Поддерживаются СБП, карты и Crypto USDT.'
                : 'Choose PRO 30-day or Lifetime Syndicate. Instant payment via Cards, SBP or Crypto.'}
            </p>
          </div>

          <div className="mono-card" style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="rrg-mono" style={{ fontSize: 12, fontWeight: 700, color: '#71717A' }}>03 / SYNC</span>
              <KeyRound size={16} color="#A1A1AA" />
            </div>
            <div style={{ fontWeight: 700, fontSize: 15 }}>{lang === 'ru' ? 'Привязка в кабинете' : 'Cabinet & HWID'}</div>
            <p style={{ margin: 0, fontSize: 12.5, color: '#A1A1AA', lineHeight: 1.5 }}>
              {lang === 'ru'
                ? 'Ключ автоматически привязывается к вашему профилю и HWID без ручной возни.'
                : 'Key automatically binds to your profile and hardware ID with zero manual friction.'}
            </p>
          </div>

          <div className="mono-card" style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="rrg-mono" style={{ fontSize: 12, fontWeight: 700, color: '#71717A' }}>04 / PLAY</span>
              <Zap size={16} color="#A1A1AA" />
            </div>
            <div style={{ fontWeight: 700, fontSize: 15 }}>{lang === 'ru' ? 'Запуск в 1 клик' : '1-Click Launch'}</div>
            <p style={{ margin: 0, fontSize: 12.5, color: '#A1A1AA', lineHeight: 1.5 }}>
              {lang === 'ru'
                ? 'Запустите лаунчер, установите пак в папку Steam и наслаждайтесь идеальным фреймтаймом.'
                : 'Install into Steam folder via lightweight launcher and enjoy razor-smooth frame times.'}
            </p>
          </div>
        </div>
      </section>

      {/* Clean Centered Before / After Slider */}
      <section style={{ marginBottom: 56 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 16, flexWrap: 'wrap', gap: 12 }}>
          <div>
            <div className="rrg-mono" style={{ fontSize: 11, color: '#71717A', letterSpacing: '0.05em' }}>
              {lang === 'ru' ? 'РЕАЛЬНЫЙ ГЕЙМПЛЕЙ ROB RUN' : 'REAL IN-GAME SCREENSHOTS'}
            </div>
            <h2 className="section-title" style={{ marginBottom: 4, marginTop: 4 }}>
              {lang === 'ru' ? 'Сравнение графики (До / После)' : 'Graphics Comparison (Before / After)'}
            </h2>
            <p className="section-sub">
              {lang === 'ru'
                ? 'Стандартный блеклый рендер Rob Run против сборки RRG с чистым небом, глубиной теней и прорисовкой каньонов.'
                : 'Vanilla washed out lighting vs RRG Graphics with crisp sky gradient, sharp mountain depth and clean contrast.'}
            </p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span className="rrg-mono" style={{ fontSize: 11.5, color: '#A1A1AA' }}>
              {sliderPct}%
            </span>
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
          className="compare-box mono-card"
          onMouseDown={(e) => handleSliderMove(e.clientX)}
          onMouseMove={(e) => (e.buttons === 1 || e.buttons === 3) && handleSliderMove(e.clientX)}
          onTouchStart={(e) => handleSliderMove(e.touches[0].clientX)}
          onTouchMove={(e) => handleSliderMove(e.touches[0].clientX)}
        >
          {/* Base After image */}
          <img
            src="./assets/game/robrun-desert-after.jpg"
            alt="ROB RUN Redux After"
            className="compare-img"
          />

          {/* Sliced Before image */}
          <div
            className="compare-cut"
            style={{
              clipPath: `polygon(0 0, ${sliderPct}% 0, ${sliderPct}% 100%, 0 100%)`,
              WebkitClipPath: `polygon(0 0, ${sliderPct}% 0, ${sliderPct}% 100%, 0 100%)`,
            }}
          >
            <img
              src="./assets/game/robrun-desert-before.jpg"
              alt="ROB RUN Vanilla Before"
              className="compare-img"
            />
          </div>

          {/* Divider line & handle */}
          <div className="compare-line" style={{ left: `${sliderPct}%` }}>
            <div className="compare-handle">
              <SlidersHorizontal size={14} color="#050507" />
            </div>
          </div>

          <div className="compare-tag tag-left">VANILLA (ДО)</div>
          <div className="compare-tag tag-right">RRG OVERHAUL (ПОСЛЕ)</div>
        </div>
      </section>

      {/* Minimalist Pricing Table */}
      <section id="pricing-plans" style={{ marginBottom: 56 }}>
        <div className="section-header">
          <h2 className="section-title">{lang === 'ru' ? 'Тарифные планы' : 'Pricing Plans'}</h2>
          <p className="section-sub">
            {lang === 'ru'
              ? 'Прозрачные условия: бесплатные базовые моды или полный PRO-доступ ко всем сборкам.'
              : 'Transparent terms: free community mods or full PRO access with automatic launcher updates.'}
          </p>
        </div>

        <div className="grid-3" style={{ alignItems: 'stretch' }}>
          {tiers.map((tier) => {
            const isFree = tier.id === 'community';
            const planCode = tier.id === 'lifetime' ? 'SYNDICATE_LIFETIME' : 'PRO_MONTH';

            return (
              <div
                key={tier.id}
                className="mono-card"
                style={{
                  padding: 24,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  border: tier.highlight ? '1px solid rgba(255,255,255,0.3)' : undefined,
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
                    {tier.features.slice(0, 4).map((feat, idx) => (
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
                      setIsAutoActivated(false);
                      setCheckoutPlan(planCode);
                    }}
                  >
                    <CreditCard size={14} /> {lang === 'ru' ? 'Оформить подписку' : 'Choose Subscription'}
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
                {lang === 'ru' ? 'Оформление подписки' : 'Checkout & Subscription'}
              </div>
              <button type="button" className="btn-ghost" style={{ padding: 7 }} onClick={() => setCheckoutPlan(null)}>
                <X size={16} />
              </button>
            </div>

            {!issuedCode ? (
              <form onSubmit={handleCheckout} style={{ display: 'grid', gap: 14 }}>
                <div style={{ padding: 14, borderRadius: 10, background: '#07080A', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <div className="rrg-mono" style={{ fontSize: 11, color: '#71717A' }}>SELECTED PLAN</div>
                  <div style={{ fontWeight: 700, fontSize: 15, marginTop: 4 }}>
                    {checkoutPlan === 'SYNDICATE_LIFETIME' ? 'Looty Lifetime — 1 490 ₽ / $19.99' : 'Syndicate PRO — 349 ₽ / $4.99'}
                  </div>
                </div>

                <div>
                  <label className="rrg-mono" style={{ display: 'block', fontSize: 11, color: '#A1A1AA', marginBottom: 6 }}>
                    {lang === 'ru' ? 'АККАУНТ ДЛЯ ПРИВЯЗКИ' : 'ACCOUNT USERNAME'}
                  </label>
                  <div style={{ position: 'relative' }}>
                    <User size={15} style={{ position: 'absolute', left: 12, top: 12, color: '#71717A' }} />
                    <input
                      className="mono-input"
                      value={buyerName}
                      onChange={(e) => setBuyerName(e.target.value)}
                      placeholder="waykegoat"
                      style={{ paddingLeft: 36, width: '100%' }}
                      required
                    />
                  </div>
                  {currentUser ? (
                    <div className="rrg-mono" style={{ fontSize: 11, color: '#10B981', marginTop: 5 }}>
                      ✓ {lang === 'ru' ? `Авторизован как ${currentUser.username}. Тариф активируется мгновенно.` : `Logged in as ${currentUser.username}. Key will auto-activate.`}
                    </div>
                  ) : (
                    <div className="rrg-mono" style={{ fontSize: 11, color: '#71717A', marginTop: 5 }}>
                      {lang === 'ru' ? 'После оплаты вы получите ключ для активации в профиле.' : 'You will receive a license code to redeem in your cabinet.'}
                    </div>
                  )}
                </div>

                <div>
                  <label className="rrg-mono" style={{ display: 'block', fontSize: 11, color: '#A1A1AA', marginBottom: 6 }}>
                    {lang === 'ru' ? 'СПОСОБ ОПЛАТЫ' : 'PAYMENT METHOD'}
                  </label>
                  <select className="mono-select" value={payMethod} onChange={(e) => setPayMethod(e.target.value)}>
                    <option value="Card / SBP">Банковская карта / СБП (0% комиссия)</option>
                    <option value="Crypto USDT">Crypto (USDT TRC20 / TON)</option>
                    <option value="Stripe / Visa">Stripe / International Cards</option>
                  </select>
                </div>

                <div style={{ display: 'flex', gap: 10, alignItems: 'center', fontSize: 11.5, color: '#71717A', padding: '8px 12px', background: '#050507', borderRadius: 8 }}>
                  <Shield size={14} color="#A1A1AA" />
                  <span>{lang === 'ru' ? 'Безопасный эквайринг, моментальная генерация лицензии' : 'Secure gateway, instant license activation'}</span>
                </div>

                <button type="submit" className="btn-white" disabled={isBusy} style={{ marginTop: 6, justifyContent: 'center', padding: 11, fontSize: 13.5 }}>
                  {isBusy ? '...' : lang === 'ru' ? 'Оплатить и получить доступ' : 'Complete Payment & Activate'}
                </button>
              </form>
            ) : (
              <div style={{ display: 'grid', gap: 16 }}>
                <div className="status-pill pill-green" style={{ justifySelf: 'start' }}>
                  <Check size={13} /> {isAutoActivated ? (lang === 'ru' ? 'ТАРИФ АКТИВИРОВАН В ПРОФИЛЕ' : 'AUTO-ACTIVATED IN PROFILE') : (lang === 'ru' ? 'КЛЮЧ ВЫПУЩЕН' : 'KEY ISSUED')}
                </div>
                
                <p style={{ margin: 0, fontSize: 13, color: '#A1A1AA' }}>
                  {isAutoActivated
                    ? (lang === 'ru'
                        ? `Подписка успешно привязана к аккаунту ${buyerName}. Перейдите в кабинет для скачивания сборок и синхронизации с лаунчером.`
                        : `Subscription active for ${buyerName}. Head to your personal cabinet to download packs and sync the launcher.`)
                    : (lang === 'ru'
                        ? 'Сохраните или скопируйте ваш лицензионный ключ для активации в личном кабинете:'
                        : 'Copy your license code below to activate in your personal cabinet:')}
                </p>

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
                  style={{ justifyContent: 'center', padding: 11 }}
                  onClick={() => {
                    setCheckoutPlan(null);
                    onNavigate('cabinet');
                  }}
                >
                  <ArrowRight size={14} /> {lang === 'ru' ? 'Перейти в личный кабинет' : 'Open Personal Cabinet'}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
