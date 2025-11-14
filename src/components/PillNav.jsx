import { useEffect, useState, useRef } from 'react';
import '../styles/PillNav.scss';
import PersonIcon from '@mui/icons-material/Person';
import MenuIcon from '@mui/icons-material/Menu';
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

  const [active, setActive] = useState(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const linksWrapRef = useRef(null);
  const highlightRef = useRef(null);
  const firstLinkRef = useRef(null);

  // Active section tracking
  useEffect(() => {
    const ids = ['hero', ...LINKS.map((l) => l.id)];
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const sectionId = e.target.id === 'hero' ? null : e.target.id;
            setActive(sectionId);
          }
        });
      },
      { rootMargin: '0px 0px -60% 0px', threshold: 0.25 }
    );

    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Drawer lock + focus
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

  // Smooth scroll helper
  const smoothScrollTo = (id, delay = 0) => {
    const el = document.getElementById(id);
    if (!el) return;
    const doScroll = () => {
      if (window.lenis) window.lenis.scrollTo(el, { offset: 0 });
      else el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    if (delay > 0) setTimeout(doScroll, delay);
    else doScroll();
  };

  const onDesktopNavClick = (id) => {
    setOpen(false);
    smoothScrollTo(id, 0);
  };

  const onMobileNavClick = (id) => {
    setOpen(false);
    window.lenis?.start?.();
    smoothScrollTo(id, 260);
  };

  // Move the green indicator under active link
  useEffect(() => {
    if (!linksWrapRef.current || !highlightRef.current) return;

    const currentBtn = linksWrapRef.current.querySelector(
      `.pillnav__link[data-id="${active || ''}"]`
    );

    if (currentBtn) {
      const { offsetLeft, offsetWidth, offsetTop, offsetHeight } = currentBtn;
      highlightRef.current.style.opacity = '1';
      highlightRef.current.style.transform = `translate(${offsetLeft}px, ${offsetTop}px)`;
      highlightRef.current.style.width = `${offsetWidth}px`;
      highlightRef.current.style.height = `${offsetHeight}px`;
    } else {
      highlightRef.current.style.opacity = '0';
    }
  }, [active]);

  // Darken bar when scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <nav
        className={`pillnav ${scrolled ? 'pillnav--scrolled' : ''}`}
        role="navigation"
        aria-label="Główna nawigacja"
      >
        <div className="pillnav__bar">
          {/* Left: Logo */}
          <button
            className="pillnav__logo"
            onClick={() => onDesktopNavClick('hero')}
            aria-label="Przejdź do początku"
          >
            <img src="/navbar/SPX_RGBW.png" alt="SPX" />
          </button>

          {/* Center: Links */}
          <div className="pillnav__links" role="tablist" ref={linksWrapRef}>
            <span className="pillnav__indicator" ref={highlightRef} aria-hidden="true" />
            {LINKS.map((link) =>
              link.external ? (
                <a
                  key={link.href}
                  className="pillnav__link"
                  data-id={link.id || ''}
                  href={link.href}
                >
                  {link.label}
                </a>
              ) : (
                <button
                  key={link.id}
                  className={`pillnav__link ${active === link.id ? 'is-active' : ''}`}
                  data-id={link.id}
                  onClick={() => onDesktopNavClick(link.id)}
                  role="tab"
                  aria-selected={active === link.id}
                >
                  {link.label}
                </button>
              )
            )}
          </div>

          {/* Right: Actions */}
          <div className="pillnav__actions">
            <a
              className="pillnav__btn"
              href="https://sp.express/site/login"
              aria-label="Zaloguj się"
            >
              <PersonIcon fontSize="large" />
            </a>
            <LangSwitch className="pillnav__lang" />
            <button
              className="pillnav__hamburger"
              aria-label="Otwórz menu"
              aria-expanded={open}
              onClick={() => setOpen(true)}
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </nav>

      {/* Backdrop */}
      <div
        className={`pillnav__backdrop ${open ? 'is-open' : ''}`}
        onClick={() => setOpen(false)}
        aria-hidden={!open}
      />

      {/* Drawer */}
      <aside className={`pillnav__drawer ${open ? 'is-open' : ''}`} role="dialog" aria-modal="true">
        <div className="pillnav__drawer-head">
          <button className="pillnav__close" onClick={() => setOpen(false)} aria-label="Zamknij">
            <CloseIcon />
          </button>
          <img src="/navbar/SPX_RGBW.png" alt="SPX" className="pillnav__drawer-logo" />
        </div>

        <nav className="pillnav__drawer-links" aria-label="Menu mobilne">
          {LINKS.map((link, i) =>
            link.external ? (
              <a
                key={link.href}
                href={link.href}
                className="pillnav__drawer-link"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ) : (
              <button
                key={link.id}
                ref={i === 0 ? firstLinkRef : null}
                className={`pillnav__drawer-link ${active === link.id ? 'is-active' : ''}`}
                onClick={() => onMobileNavClick(link.id)}
              >
                {link.label}
              </button>
            )
          )}

          <a className="pillnav__drawer-login" href="https://sp.express/site/login">
            <PersonIcon /> {t('nav.login')}
          </a>
        </nav>

        <div className="pillnav__drawer-lang">
          <LangSwitch />
        </div>
      </aside>
    </>
  );
}
