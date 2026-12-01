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
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <p style={{ color: '#9ca3af', margin: 0 }}>Дата актуальной редакции: 01.12.2026</p>
                <p><strong>1. Общие положения</strong><br />1.1. Настоящее Пользовательское соглашение (Публичная оферта, далее — «Соглашение») регулирует порядок использования онлайн-сервиса и программного обеспечения «ROB RUN GRAPHICS» (сайт robrun-graphics.ru и десктоп-приложение, далее — «Сервис»), предоставляемого самозанятым Бубновым Никитой Леонидовичем (ИНН 330573690697, далее — «Администрация» / «Исполнитель»).</p>
                <p>1.2. Используя Сервис, включая регистрацию, оплату услуг или получение доступа к материалам, Пользователь подтверждает, что полностью ознакомился с условиями настоящего Соглашения и принимает их в полном объёме. В случае несогласия Пользователь обязан прекратить использование Сервиса.</p>
                <p><strong>2. Характер услуг и цифровых товаров</strong><br />2.1. Сервис предоставляет цифровые товары и услуги нематериального характера: доступ к программному обеспечению «ROB RUN GRAPHICS» (PRO-подписка на 7 дней — 119 ₽, 30 дней — 249 ₽, Навсегда — 1 890 ₽), модулям кастомизации интерфейса, визуальной оптимизации и обновлениям каталога.<br />2.2. Пользователь осознаёт и соглашается, что ценность цифровых товаров и услуг Сервиса заключается в систематизации, форме подачи, программной автоматизации, сопровождении, поддержке и обновлениях.</p>
                <p><strong>3. Отказ от гарантий и ответственности</strong><br />3.1. Сервис предоставляется на условиях «AS IS» («как есть»). Администрация не гарантирует бесперебойную работу при изменении файлов игры сторонними обновлениями, но прилагает разумные усилия для выпуска обновлений совместимости.<br />3.2. Сервис является независимым программным инструментом кастомизации и не аффилирован с разработчиком/издателем игры ROB RUN (Kefir).</p>
                <p><strong>4. Порядок оплаты и активации</strong><br />4.1. Оплата производится непосредственно на сайте через платёжный шлюз Platega.io (СБП, банковские карты). Доступ активируется автоматически после подтверждения платежа (статус CONFIRMED) для указанного аккаунта.<br />4.2. Исполнитель вправе изменять тарифы и условия Соглашения без предварительного уведомления, актуальная версия всегда размещена на сайте.</p>
                <p><strong>5. Реквизиты Исполнителя</strong><br />Бубнов Никита Леонидович (плательщик НПД / самозанятый), ИНН: 330573690697. Сайт: https://robrun-graphics.ru. Поддержка: @robrun_graphicsbot.</p>
              </div>
            )}
            {legalDoc === 'privacy' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <p style={{ color: '#9ca3af', margin: 0 }}>Дата актуальной редакции: 01.12.2026</p>
                <p><strong>1. Общие положения</strong><br />1.1. Настоящая Политика конфиденциальности (далее — «Политика») регулирует порядок сбора, использования и защиты информации, которую Пользователь передаёт при использовании сервиса ROB RUN GRAPHICS (сайт robrun-graphics.ru и десктоп-приложение).<br />1.2. Используя Сервис, Пользователь подтверждает своё согласие с условиями Политики в соответствии с 152-ФЗ «О персональных данных».</p>
                <p><strong>2. Сбор информации</strong><br />2.1. Сервис может собирать минимально необходимые данные: идентификаторы аккаунта (Telegram ID, username), техническую информацию (IP-адрес, данные браузера/ОС) и историю взаимодействий/платежей (статус заказа без хранения данных банковских карт).<br />2.2. Сервис не требует предоставления паспортных данных, документов или иных избыточных сведений.</p>
                <p><strong>3. Использование и передача информации</strong><br />3.1. Данные используются исключительно для обеспечения работы Сервиса, активации подписки, связи с Пользователем и технической поддержки.<br />3.2. Передача информации третьим лицам возможна только платёжному шлюзу (Platega.io) для проведения оплаты либо в случаях, прямо установленных законодательством РФ.</p>
                <p><strong>4. Хранение, защита и ответственность</strong><br />4.1. Хранение данных осуществляется в течение срока, необходимого для исполнения обязательств, с применением разумных мер технической защиты.<br />4.2. Пользователь вправе запросить удаление своих данных, обратившись в поддержку @robrun_graphicsbot. Администрация вправе обновлять Политику; актуальная редакция публикуется на сайте.</p>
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
