// src/components/PillNav.jsx
import { useEffect, useState, useRef } from 'react';
import '../styles/PillNav.scss';
import PersonIcon from '@mui/icons-material/Person';
import CloseIcon from '@mui/icons-material/Close';
import LangSwitch from './LangSwitch';
import { useTranslation } from 'react-i18next';

export default function PillNav() {
  const { t } = useTranslation();

  const LINKS = [
    { id: 'core-services', label: t('nav.services') },
    { id: 'about', label: t('nav.about') },
    { id: 'sender-problems', label: t('nav.problems') },
    { id: 'client-panel', label: t('nav.panel') },
    { id: 'faq', label: t('nav.faq') },
    { id: 'contact', label: t('nav.contact') },
  ];

  const [open, setOpen] = useState(false);
  const firstLinkRef = useRef(null);

  // blokada scrolla + ESC
  useEffect(() => {
    if (open) {
      document.documentElement.classList.add('is-nav-open');
      window.lenis?.stop?.();
      setTimeout(() => firstLinkRef.current?.focus(), 0);
    } else {
      document.documentElement.classList.remove('is-nav-open');
      window.lenis?.start?.();
    }

    const onEsc = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onEsc);
    return () => document.removeEventListener('keydown', onEsc);
  }, [open]);

  const smoothScrollTo = (id, delay = 0) => {
    const el = document.getElementById(id);
    if (!el) return;

    const doScroll = () => {
      // jeśli używasz Lenis – super
      if (window.lenis) {
        window.lenis.scrollTo(el, {
          offset: 0,
          duration: 1.0,
          easing: (t) => 1 - Math.pow(1 - t, 3), // miękko
        });
      } else {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    if (delay > 0) setTimeout(doScroll, delay);
    else doScroll();
  };

  const handleNavClick = (id) => {
    // zamknij panel
    setOpen(false);
    // daj przeglądarce 200–250 ms na zdjęcie blur / odpalenie Lenis
    smoothScrollTo(id, 250);
  };

  return (
    <>
      {/* GÓRNY PASEK */}
      <nav className="pillnav" role="navigation" aria-label="Główna nawigacja">
        <div className="pillnav__bar">
          {/* LEWO: logo */}
          <button
            className="pillnav__logo"
            onClick={() => smoothScrollTo('hero')}
            aria-label="Przejdź do początku strony"
          >
            <img src="/navbar/SPX_RGBW.png" alt="SPX" />
          </button>

          {/* ŚRODEK: + MENU (z microinteractions) */}
          <button
            type="button"
            className={`pillnav__menu-toggle ${open ? 'is-open' : ''}`}
            onClick={() => setOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={open}
            aria-controls="main-menu-panel"
          >
            <span className="pillnav__menu-sign">+</span>
            <span className="pillnav__menu-label">MENU</span>
          </button>
        </div>
      </nav>

      {/* BACKDROP */}
      <div
        className={`pillnav__backdrop ${open ? 'is-open' : ''}`}
        onClick={() => setOpen(false)}
        aria-hidden={!open}
      />

      {/* PANEL MENU (glass card) */}
      <aside
        id="main-menu-panel"
        className={`pillnav__panel ${open ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Menu nawigacji"
      >
        <div className="pillnav__panel-inner">
          {/* HEADER PANELU */}
          <header className="pillnav__panel-head">
            <img src="/navbar/SPX_RGBW.png" alt="SPX" className="pillnav__panel-logo" />
            <button
              type="button"
              className="pillnav__panel-close"
              onClick={() => setOpen(false)}
              aria-label="Zamknij menu"
            >
              <CloseIcon fontSize="small" />
            </button>
          </header>

          {/* LINKI – z animacją wejścia (stagger) */}
          <nav className="pillnav__panel-links">
            {LINKS.map((link, idx) => (
              <button
                key={link.id}
                ref={idx === 0 ? firstLinkRef : null}
                className="pillnav__panel-link"
                onClick={() => handleNavClick(link.id)}
                // index przekazywany jako CSS custom property do opóźnienia animacji
                style={{ '--delay-index': idx }}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* FOOTER: język + login */}
          <footer className="pillnav__panel-footer">
            <div className="pillnav__panel-footer-col">
              <span className="pillnav__panel-caption">{t('Język') || 'Język'}</span>
              <LangSwitch />
            </div>

            <div className="pillnav__panel-footer-col pillnav__panel-login-col">
              <a
                className="pillnav__panel-login"
                href="https://sp.express/site/login"
                target="_blank"
                rel="noopener noreferrer"
              >
                <PersonIcon fontSize="small" />
                <span>{t('nav.login') || 'Zaloguj się'}</span>
              </a>
            </div>
          </footer>
        </div>
      </aside>
    </>
  );
}
