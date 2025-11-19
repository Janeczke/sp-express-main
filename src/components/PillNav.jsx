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
    { id: 'about', label: t('nav.about') },
    { id: 'spx', label: t('nav.services') },
    { id: 'sponsors', label: t('nav.sponsors') },
    { id: 'services', label: t('nav.why') },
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

  // helper do smooth scrolla
  const smoothScrollTo = (id, delay = 0) => {
    const el = document.getElementById(id);
    if (!el) return;

    const doScroll = () => {
      if (window.lenis) {
        window.lenis.scrollTo(el, { offset: 0 });
      } else {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    if (delay > 0) setTimeout(doScroll, delay);
    else doScroll();
  };

  const handleNavClick = (id) => {
    setOpen(false);
    smoothScrollTo(id, 0);
  };

  return (
    <>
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

          {/* ŚRODEK: + MENU / × MENU */}
          <button
            type="button"
            className="pillnav__menu-toggle"
            onClick={() => setOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={open}
            aria-controls="main-menu-panel"
          >
            <span className="pillnav__menu-sign">+</span>
            <span className="pillnav__menu-label">MENU</span>
          </button>

          {/* PRAWO: Zaloguj */}
          <div className="pillnav__right">
            <a className="pillnav__login-btn" href="https://sp.express/site/login">
              <PersonIcon fontSize="small" />
              <span>{t('nav.login') || 'Log in'}</span>
            </a>
          </div>
        </div>
      </nav>

      {/* Backdrop */}
      <div
        className={`pillnav__backdrop ${open ? 'is-open' : ''}`}
        onClick={() => setOpen(false)}
        aria-hidden={!open}
      />

      {/* Panel menu */}
      <aside
        id="main-menu-panel"
        className={`pillnav__panel ${open ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Menu nawigacji"
      >
        <div className="pillnav__panel-inner">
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

          <nav className="pillnav__panel-links">
            {LINKS.map((link, idx) => (
              <button
                key={link.id}
                ref={idx === 0 ? firstLinkRef : null}
                className="pillnav__panel-link"
                onClick={() => handleNavClick(link.id)}
              >
                {link.label}
              </button>
            ))}
          </nav>

          <footer className="pillnav__panel-footer">
            <div className="pillnav__panel-footer-col">
              <span className="pillnav__panel-caption">Język</span>
              <LangSwitch />
            </div>

            {/* Możesz tu kiedyś dorzucić mail/telefon jak w Effica */}
            {/* <div className="pillnav__panel-footer-col">
              <span className="pillnav__panel-caption">Kontakt</span>
              <a href="mailto:hello@spx.com" className="pillnav__panel-email">
                hello@spx.com
              </a>
            </div> */}
          </footer>
        </div>
      </aside>
    </>
  );
}
