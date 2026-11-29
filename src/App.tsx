import React, { useState } from 'react';
import { Layers, Home, Send } from 'lucide-react';
import { Lang } from './i18n';
import { StorefrontView } from './components/StorefrontView';

type RouteTab = 'store' | 'catalog';

export function App() {
  const [lang, setLang] = useState<Lang>('ru');
  const [tab, setTab] = useState<RouteTab>('store');
  const [legalDoc, setLegalDoc] = useState<'offer' | 'privacy' | 'refund' | null>(null);

  const navigate = (next: RouteTab, sectionId?: string) => {
    setTab(next);
    if (sectionId) {
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="app-shell">
      <header className="top-nav">
        <div className="top-nav-inner">
          <button type="button" className="brand-trigger" onClick={() => navigate('store')}>
            <img
              src="./assets/noir/keyart-chrome-stealth-emblem.png"
              alt="ROB RUN GRAPHICS"
              className="brand-avatar"
            />
            <div className="rrg-display" style={{ fontSize: 15, fontWeight: 900, letterSpacing: '-0.01em' }}>
              ROB RUN <span className="chrome-text">GRAPHICS</span>
            </div>
          </button>

          <nav className="nav-tabs" aria-label="Primary Navigation">
            <button type="button" className={`nav-tab ${tab === 'store' ? 'active' : ''}`} onClick={() => navigate('store')}>
              <Home size={14} /> {lang === 'ru' ? 'Главная' : 'Home'}
            </button>
            <button type="button" className={`nav-tab ${tab === 'catalog' ? 'active' : ''}`} onClick={() => navigate('store', 'real-mods')}>
              <Layers size={14} /> {lang === 'ru' ? 'Что в приложении' : 'Features & Mods'}
            </button>
          </nav>

          <div className="nav-right">
            <a
              href="https://t.me/robrun_graphicsbot"
              target="_blank"
              rel="noreferrer"
              className="btn-white"
              style={{ padding: '7px 14px', fontSize: 12.5, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 6 }}
            >
              <Send size={13} /> {lang === 'ru' ? 'Бот / Купить' : 'Telegram Bot'}
            </a>
            <div className="lang-switch">
              <button type="button" className={`lang-btn ${lang === 'ru' ? 'active' : ''}`} onClick={() => setLang('ru')}>
                RU
              </button>
              <button type="button" className={`lang-btn ${lang === 'en' ? 'active' : ''}`} onClick={() => setLang('en')}>
                EN
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="page-container">
        <StorefrontView lang={lang} />
      </main>

      <footer style={{ borderTop: '1px solid rgba(255,255,255,0.08)', marginTop: 48, padding: '28px 20px 40px', maxWidth: 1200, marginInline: 'auto', fontSize: 12, color: '#9ca3af', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12, alignItems: 'center' }}>
          <div>
            <strong style={{ color: '#fff' }}>ROB RUN GRAPHICS</strong> · Самозанятый Бубнов Никита Леонидович · ИНН 330573690697
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
            <button type="button" onClick={() => setLegalDoc('offer')} style={{ background: 'none', border: 'none', color: '#d4d4d8', cursor: 'pointer', padding: 0, textDecoration: 'underline' }}>Публичная оферта</button>
            <button type="button" onClick={() => setLegalDoc('privacy')} style={{ background: 'none', border: 'none', color: '#d4d4d8', cursor: 'pointer', padding: 0, textDecoration: 'underline' }}>Политика конфиденциальности (152-ФЗ)</button>
            <button type="button" onClick={() => setLegalDoc('refund')} style={{ background: 'none', border: 'none', color: '#d4d4d8', cursor: 'pointer', padding: 0, textDecoration: 'underline' }}>Условия возврата</button>
            <a href="https://t.me/robrun_graphicsbot" target="_blank" rel="noreferrer" style={{ color: '#fff' }}>Поддержка: @robrun_graphicsbot</a>
          </div>
        </div>
        <div style={{ color: '#71717a', lineHeight: 1.5 }}>
          ROB RUN GRAPHICS является независимым программным инструментом кастомизации и визуальной оптимизации и не аффилирован с разработчиком/издателем игры ROB RUN (Kefir). Все торговые марки принадлежат их правообладателям.
        </div>
      </footer>

      {legalDoc && (
        <div className="modal-backdrop" onClick={() => setLegalDoc(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 999, padding: 20 }}>
          <div className="modal-panel" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 680, maxHeight: '80vh', overflow: 'auto', background: '#111216', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 14, padding: 24, color: '#e4e4e7', fontSize: 13, lineHeight: 1.6 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <h3 style={{ margin: 0, color: '#fff' }}>
                {legalDoc === 'offer' ? 'Публичная оферта' : legalDoc === 'privacy' ? 'Политика конфиденциальности (152-ФЗ)' : 'Политика возврата средств'}
              </h3>
              <button type="button" onClick={() => setLegalDoc(null)} style={{ background: 'rgba(255,255,255,0.08)', color: '#fff', border: 'none', borderRadius: 8, padding: '6px 12px', cursor: 'pointer' }}>Закрыть</button>
            </div>
            {legalDoc === 'offer' && (
              <div>
                <p><strong>1. Общие положения.</strong> Настоящая публичная оферта является официальным предложением самозанятого Бубнова Никиты Леонидовича (ИНН 330573690697, далее — «Исполнитель») заключить договор на предоставление права использования программного обеспечения «ROB RUN GRAPHICS» (PRO-подписка).</p>
                <p><strong>2. Тарифы и порядок оплаты.</strong> Доступ к PRO-модулям предоставляется на выбранный срок: 7 дней — 119 ₽, 30 дней — 249 ₽, Навсегда (бессрочно на весь период работы сервиса) — 1 890 ₽. Оплата производится безналичным расчётом через платёжный сервис Platega.io.</p>
                <p><strong>3. Момент исполнения.</strong> Доступ активируется автоматически в течение нескольких минут после подтверждения оплаты для указанного Telegram-аккаунта в @robrun_graphicsbot.</p>
                <p><strong>4. Реквизиты Исполнителя.</strong> Бубнов Никита Леонидович (плательщик НПД / самозанятый), ИНН: 330573690697. Поддержка: https://t.me/robrun_graphicsbot.</p>
              </div>
            )}
            {legalDoc === 'privacy' && (
              <div>
                <p><strong>1. Обработка данных (152-ФЗ).</strong> Сервис «ROB RUN GRAPHICS» обрабатывает минимально необходимые данные пользователя исключительно для авторизации и учёта срока подписки: Telegram ID, публичный username и историю платежей (статус заказа без хранения данных банковских карт).</p>
                <p><strong>2. Безопасность и передача.</strong> Платёжные реквизиты обрабатываются на защищённой стороне шлюза Platega.io. Данные не передаются третьим лицам, кроме случаев, предусмотренных законом РФ.</p>
                <p><strong>3. Удаление данных.</strong> Пользователь вправе запросить удаление аккаунта и данных через службу поддержки в @robrun_graphicsbot.</p>
              </div>
            )}
            {legalDoc === 'refund' && (
              <div>
                <p><strong>1. Цифровой товар и подписка.</strong> В соответствии со ст. 26.1 Закона РФ «О защите прав потребителей» возврат средств за цифровой доступ надлежащего качества после активации подписки не производится.</p>
                <p><strong>2. Техническая неисправность.</strong> Если ПО не запускается на поддерживаемой ОС (Windows 10/11) и проблема не устранена поддержкой в течение 48 часов с момента обращения в @robrun_graphicsbot, средства подлежат возврату в полном объёме.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
