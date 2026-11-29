import React, { useCallback, useEffect, useState } from 'react';
import { CheckCircle2, Home, Layers, Shield, User, LogIn } from 'lucide-react';
import { Lang } from './i18n';
import { dataClient, ModRecord, UserRecord } from './services/dataClient';
import { StorefrontView } from './components/StorefrontView';
import { CatalogView } from './components/CatalogView';
import { CabinetView } from './components/CabinetView';
import { AdminConsoleView } from './components/AdminConsoleView';

type RouteTab = 'store' | 'catalog' | 'cabinet' | 'admin';

function parseHashTab(): RouteTab {
  const h = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (h === 'catalog' || h === 'cabinet' || h === 'profile' || h === 'admin') {
    return h === 'profile' ? 'cabinet' : h;
  }
  return 'store';
}

export function App() {
  const [lang, setLang] = useState<Lang>('ru');
  const [tab, setTab] = useState<RouteTab>(parseHashTab);
  const [mods, setMods] = useState<ModRecord[]>([]);
  const [currentUser, setCurrentUser] = useState<UserRecord | null>(() => dataClient.getCurrentUser());
  const [userPlan, setUserPlan] = useState<'FREE' | 'PRO' | 'LIFETIME'>(() => {
    const u = dataClient.getCurrentUser();
    return u?.plan || 'FREE';
  });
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
    window.location.hash = next === 'store' ? '#/' : `#/${next === 'cabinet' ? 'profile' : next}`;
  };

  const refreshMods = useCallback(async () => {
    const published = await dataClient.getMods(false);
    setMods(published);
  }, []);

  useEffect(() => {
    const onHash = () => setTab(parseHashTab());
    window.addEventListener('hashchange', onHash);
    (async () => {
      await dataClient.detectBackend();
      const u = dataClient.getCurrentUser();
      if (u) {
        setCurrentUser(u);
        setUserPlan(u.plan);
      }
      await refreshMods();
    })();
    return () => window.removeEventListener('hashchange', onHash);
  }, [refreshMods]);

  const handleUserChanged = (u: UserRecord | null) => {
    setCurrentUser(u);
    setUserPlan(u?.plan || 'FREE');
  };

  return (
    <div className="app-shell">
      <header className="top-nav">
        <div className="top-nav-inner">
          {/* Left: Telegram Chrome Shield Logo */}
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

          {/* Center: Clean Minimal Navigation */}
          <nav className="nav-tabs" aria-label="Primary Navigation">
            <button type="button" className={`nav-tab ${tab === 'store' ? 'active' : ''}`} onClick={() => navigate('store')}>
              <Home size={14} /> {lang === 'ru' ? 'Главная' : 'Home'}
            </button>
            <button type="button" className={`nav-tab ${tab === 'catalog' ? 'active' : ''}`} onClick={() => navigate('catalog')}>
              <Layers size={14} /> {lang === 'ru' ? 'Каталог' : 'Catalog'}
            </button>
            <button type="button" className={`nav-tab ${tab === 'admin' ? 'active' : ''}`} onClick={() => navigate('admin')}>
              <Shield size={14} /> {lang === 'ru' ? 'Админка' : 'Admin'}
            </button>
          </nav>

          {/* Right: Profile + Language Toggle */}
          <div className="nav-actions">
            <button
              type="button"
              className={`profile-btn ${tab === 'cabinet' ? 'active' : ''}`}
              onClick={() => navigate('cabinet')}
            >
              {currentUser ? <User size={14} /> : <LogIn size={14} />}
              <span>
                {currentUser
                  ? currentUser.username
                  : lang === 'ru'
                  ? 'Войти'
                  : 'Sign In'}
              </span>
              {currentUser && userPlan !== 'FREE' && (
                <span className="rrg-mono" style={{ fontSize: 10, padding: '1px 5px', borderRadius: 4, background: tab === 'cabinet' ? '#050507' : '#FFFFFF', color: tab === 'cabinet' ? '#FFFFFF' : '#050507' }}>
                  {userPlan}
                </span>
              )}
            </button>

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
            currentUser={currentUser}
            onNavigate={navigate}
            onNotify={notify}
            onKeyIssued={(code) => setLastIssuedKey(code)}
            onPlanUpgraded={(plan) => setUserPlan(plan)}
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
            currentUser={currentUser}
            userPlan={userPlan}
            lastIssuedKey={lastIssuedKey}
            onNavigateStore={() => navigate('store')}
            onUserChanged={handleUserChanged}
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
