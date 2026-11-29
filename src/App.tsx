import React, { useCallback, useEffect, useState } from 'react';
import {
  CheckCircle2,
  Database,
  Image as ImageIcon,
  KeyRound,
  Layers,
  Shield,
  Store,
} from 'lucide-react';
import { Lang } from './i18n';
import { dataClient, ModRecord } from './services/dataClient';
import { StorefrontView } from './components/StorefrontView';
import { CatalogView } from './components/CatalogView';
import { CabinetView } from './components/CabinetView';
import { AdminConsoleView } from './components/AdminConsoleView';
import { BrandAssetsView } from './components/BrandAssetsView';

type RouteTab = 'store' | 'catalog' | 'cabinet' | 'admin' | 'brand';

function parseHashTab(): RouteTab {
  const h = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (h === 'catalog' || h === 'cabinet' || h === 'admin' || h === 'brand') return h;
  return 'store';
}

export function App() {
  const [lang, setLang] = useState<Lang>('ru');
  const [tab, setTab] = useState<RouteTab>(parseHashTab);
  const [backendMode, setBackendMode] = useState<'sqlite' | 'sandbox'>('sandbox');
  const [mods, setMods] = useState<ModRecord[]>([]);
  const [userPlan, setUserPlan] = useState<'FREE' | 'PRO' | 'LIFETIME'>('FREE');
  const [lastIssuedKey, setLastIssuedKey] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const notify = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 2800);
  }, []);

  const navigate = (next: RouteTab) => {
    setTab(next);
    window.location.hash = next === 'store' ? '#/' : `#/${next}`;
  };

  const refreshMods = useCallback(async () => {
    const published = await dataClient.getMods(false);
    setMods(published);
  }, []);

  useEffect(() => {
    const onHash = () => setTab(parseHashTab());
    window.addEventListener('hashchange', onHash);
    (async () => {
      const mode = await dataClient.detectBackend();
      setBackendMode(mode);
      await refreshMods();
    })();
    return () => window.removeEventListener('hashchange', onHash);
  }, [refreshMods]);

  return (
    <div className="app-shell">
      <header className="top-nav">
        <div className="top-nav-inner">
          <button type="button" className="brand-trigger" onClick={() => navigate('store')}>
            <img src="./assets/logos/rrg-mono-mark.svg" alt="RRG" />
            <div>
              <div className="rrg-display" style={{ fontSize: 15, fontWeight: 900, lineHeight: 1.05 }}>
                ROB RUN <span className="chrome-text">GRAPHICS</span>
              </div>
              <div className="rrg-mono" style={{ fontSize: 10, color: '#71717A', letterSpacing: '0.08em' }}>
                {backendMode === 'sqlite' ? 'SQLITE API CONNECTED' : 'GH-PAGES SANDBOX READY'}
              </div>
            </div>
          </button>

          <nav className="nav-tabs" aria-label="Primary Navigation">
            <button type="button" className={`nav-tab ${tab === 'store' ? 'active' : ''}`} onClick={() => navigate('store')}>
              <Store size={14} /> {lang === 'ru' ? 'Витрина' : 'Storefront'}
            </button>
            <button type="button" className={`nav-tab ${tab === 'catalog' ? 'active' : ''}`} onClick={() => navigate('catalog')}>
              <Layers size={14} /> {lang === 'ru' ? 'Каталог' : 'Catalog'}
            </button>
            <button type="button" className={`nav-tab ${tab === 'cabinet' ? 'active' : ''}`} onClick={() => navigate('cabinet')}>
              <KeyRound size={14} /> {lang === 'ru' ? 'Кабинет' : 'Cabinet'}
            </button>
            <button type="button" className={`nav-tab ${tab === 'admin' ? 'active' : ''}`} onClick={() => navigate('admin')}>
              <Shield size={14} /> {lang === 'ru' ? 'Админка' : 'Admin'}
            </button>
            <button type="button" className={`nav-tab ${tab === 'brand' ? 'active' : ''}`} onClick={() => navigate('brand')}>
              <ImageIcon size={14} /> {lang === 'ru' ? 'Соцсети и Лого' : 'Brand & Socials'}
            </button>
          </nav>

          <div className="nav-actions">
            <span className="status-pill pill-mono" title="Data persistence mode">
              <Database size={11} /> {backendMode === 'sqlite' ? 'SQLITE' : 'SANDBOX'}
            </span>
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
        {tab === 'store' && (
          <StorefrontView
            lang={lang}
            mods={mods}
            onNavigate={navigate}
            onNotify={notify}
            onKeyIssued={(code) => setLastIssuedKey(code)}
            onRefresh={refreshMods}
          />
        )}
        {tab === 'catalog' && (
          <CatalogView
            lang={lang}
            mods={mods}
            userPlan={userPlan}
            onModsUpdated={refreshMods}
            onNotify={notify}
          />
        )}
        {tab === 'cabinet' && (
          <CabinetView
            lang={lang}
            mods={mods}
            userPlan={userPlan}
            lastIssuedKey={lastIssuedKey}
            onPlanUpgraded={(plan) => setUserPlan(plan)}
            onNotify={notify}
          />
        )}
        {tab === 'admin' && (
          <AdminConsoleView
            lang={lang}
            onPublicDataChanged={refreshMods}
            onNotify={notify}
          />
        )}
        {tab === 'brand' && <BrandAssetsView lang={lang} onNotify={notify} />}
      </main>

      {toast && (
        <div className="toast-float" role="status">
          <CheckCircle2 size={16} color="#FFFFFF" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}

export default App;
