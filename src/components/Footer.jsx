import '../styles/Footer.scss';
import FacebookIcon from '@mui/icons-material/Facebook';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import InstagramIcon from '@mui/icons-material/Instagram';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import DescriptionIcon from '@mui/icons-material/Description';
import RequestQuoteIcon from '@mui/icons-material/RequestQuote';
import PlagiarismIcon from '@mui/icons-material/Plagiarism';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import i18n from '../i18n';

function LanguagePicker({ value, onChange, options }) {
  const [open, setOpen] = useState(false);
  const [dropUp, setDropUp] = useState(true);
  const btnRef = useRef(null);
  const listRef = useRef(null);
  const [focusIndex, setFocusIndex] = useState(-1);

  useEffect(() => {
    const onDocClick = (e) => {
      if (!open) return;
      if (
        btnRef.current &&
        !btnRef.current.contains(e.target) &&
        listRef.current &&
        !listRef.current.contains(e.target)
      ) {
        setOpen(false);
        setFocusIndex(-1);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const btn = btnRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const spaceAbove = rect.top;
    const spaceBelow = window.innerHeight - rect.bottom;
    const shouldDropUp = spaceAbove >= 200 || spaceAbove > spaceBelow;
    setDropUp(shouldDropUp);
  }, [open]);

  const onButtonKeyDown = (e) => {
    if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setOpen(true);
      setFocusIndex(
        Math.max(
          0,
          options.findIndex((o) => o.code === value)
        )
      );
    }
  };

  const onListKeyDown = (e) => {
    if (e.key === 'Escape') {
      setOpen(false);
      setFocusIndex(-1);
      btnRef.current?.focus();
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setFocusIndex((i) => (i + 1) % options.length);
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      setFocusIndex((i) => (i - 1 + options.length) % options.length);
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      const opt = options[focusIndex];
      if (opt) {
        onChange(opt.code);
        setOpen(false);
        setFocusIndex(-1);
        btnRef.current?.focus();
      }
    }
  };

  useEffect(() => {
    if (!open || focusIndex < 0) return;
    const list = listRef.current;
    const item = list?.children?.[focusIndex];
    if (item?.scrollIntoView) item.scrollIntoView({ block: 'nearest' });
  }, [open, focusIndex]);

  const onListWheel = (e) => {
    const list = listRef.current;
    if (!list) return;
    e.preventDefault();
    e.stopPropagation();
    list.scrollTop += e.deltaY;
  };

  const current = options.find((o) => o.code === value) || options[0];

  return (
    <div className="langpicker">
      <button
        ref={btnRef}
        className={`langpicker__button ${open ? 'is-open' : ''}`}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={onButtonKeyDown}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Wybór języka"
      >
        <span className="langpicker__flag">{current.flag}</span>
        <span className="langpicker__label">{current.label}</span>
        <ExpandMoreIcon className="langpicker__chev" fontSize="small" />
      </button>

      {open && (
        <ul
          ref={listRef}
          className={`langpicker__menu ${dropUp ? 'is-up' : 'is-down'}`}
          role="listbox"
          aria-activedescendant={
            focusIndex >= 0 ? `lang-opt-${options[focusIndex].code}` : undefined
          }
          tabIndex={-1}
          onKeyDown={onListKeyDown}
          onWheel={onListWheel}
        >
          {options.map((opt, idx) => (
            <li
              id={`lang-opt-${opt.code}`}
              key={opt.code}
              role="option"
              aria-selected={value === opt.code}
              className={`langpicker__item ${value === opt.code ? 'is-active' : ''} ${
                idx === focusIndex ? 'is-focused' : ''
              }`}
              onClick={() => {
                onChange(opt.code);
                setOpen(false);
                setFocusIndex(-1);
              }}
              onMouseEnter={() => setFocusIndex(idx)}
            >
              <span className="langpicker__flag">{opt.flag}</span>
              <span className="langpicker__label">{opt.label}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

const LANGS = [
  { code: 'bg', label: 'Български', flag: '🇧🇬' },
  { code: 'cn', label: '中文', flag: '🇨🇳' },
  { code: 'cz', label: 'Čeština', flag: '🇨🇿' },
  { code: 'de', label: 'Deutsch', flag: '🇩🇪' },
  { code: 'dk', label: 'Dansk', flag: '🇩🇰' },
  { code: 'ee', label: 'Eesti', flag: '🇪🇪' },
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'es', label: 'Español', flag: '🇪🇸' },
  { code: 'fi', label: 'Suomi', flag: '🇫🇮' },
  { code: 'gr', label: 'Ελληνικά', flag: '🇬🇷' },
  { code: 'hu', label: 'Magyar', flag: '🇭🇺' },
  { code: 'id', label: 'Indonesia', flag: '🇮🇩' },
  { code: 'it', label: 'Italiano', flag: '🇮🇹' },
  { code: 'jp', label: '日本語', flag: '🇯🇵' },
  { code: 'kr', label: '한국어', flag: '🇰🇷' },
  { code: 'lv', label: 'Latviešu', flag: '🇱🇻' },
  { code: 'no', label: 'Norsk', flag: '🇳🇴' },
  { code: 'pl', label: 'Polski', flag: '🇵🇱' },
  { code: 'pt', label: 'Português', flag: '🇵🇹' },
  { code: 'ro', label: 'Română', flag: '🇷🇴' },
  { code: 'ru', label: 'Русский', flag: '🇷🇺' },
  { code: 'sa', label: 'العربية', flag: '🇸🇦' },
  { code: 'se', label: 'Svenska', flag: '🇸🇪' },
  { code: 'si', label: 'Slovenščina', flag: '🇸🇮' },
  { code: 'sk', label: 'Slovenčina', flag: '🇸🇰' },
  { code: 'tr', label: 'Türkçe', flag: '🇹🇷' },
  { code: 'ua', label: 'Українська', flag: '🇺🇦' },
  { code: 'vn', label: 'Tiếng Việt', flag: '🇻🇳' },
];

function normalizeLng(lng) {
  return (lng || 'pl').split('-')[0];
}

export default function Footer() {
  const { t } = useTranslation();

  const [lang, setLang] = useState(normalizeLng(i18n.language));

  useEffect(() => {
    const saved = localStorage.getItem('lang');
    const initial =
      saved && ['pl', 'en', 'de'].includes(saved) ? saved : normalizeLng(i18n.language) || 'pl';
    if (initial !== normalizeLng(i18n.language)) i18n.changeLanguage(initial);
    setLang(initial);
  }, []);

  useEffect(() => {
    const handler = (lng) => setLang(normalizeLng(lng));
    i18n.on('languageChanged', handler);
    return () => i18n.off('languageChanged', handler);
  }, []);

  const changeLang = (val) => {
    const next = normalizeLng(val);
    localStorage.setItem('lang', next);
    i18n.changeLanguage(next);
  };

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <img className="footer__logo" src="/navbar/SPX_RGBW.png" alt="SPX" />
        </div>

        <div className="footer__col">
          <h4 className="footer__title">{t('footer.companyData')}</h4>
          <ul className="footer__list">
            <li>
              <span className="u-dim">{t('footer.address')}</span>
              <div>Nowowiejska 17, 48-303 Nysa</div>
            </li>
            <li>
              <span className="u-dim">{t('footer.regon')}</span>
              <div>386789741</div>
            </li>
            <li>
              <span className="u-dim">{t('footer.nip')}</span>
              <div>8971881964</div>
            </li>
          </ul>
        </div>

        <div className="footer__col">
          <h4 className="footer__title">{t('footer.contact')}</h4>
          <ul className="footer__list">
            <li>
              <span className="u-dim">{t('footer.phone')}</span>
              <div>
                <a href="tel:+48221221218">+48 22 122 12 18</a>
              </div>
            </li>
            <li>
              <span className="u-dim">{t('footer.email')}</span>
              <div>
                <a href="mailto:cs@sp.express">cs@sp.express</a>
              </div>
            </li>
            <li>
              <span className="u-dim">{t('footer.social')}</span>
              <div className="footer__social">
                <a
                  href="https://www.instagram.com/spx_logistics_in_green_mode"
                  aria-label="Instagram"
                  className="footer__social-link"
                >
                  <InstagramIcon fontSize="large" />
                </a>
                <a
                  href="https://www.facebook.com/p/SPX-Logistics-in-GREEN-MODE-61555016201589"
                  aria-label="Facebook"
                  className="footer__social-link"
                >
                  <FacebookIcon fontSize="large" />
                </a>
                <a
                  href="https://pl.linkedin.com/company/spxgreenmode"
                  aria-label="LinkedIn"
                  className="footer__social-link"
                >
                  <LinkedInIcon fontSize="large" />
                </a>
              </div>
            </li>
          </ul>
        </div>

        <div className="footer__col">
          <h4 className="footer__title">{t('footer.general')}</h4>
          <ul className="footer__list">
            <li>
              <span className="u-dim">{t('footer.rights')}</span>
              <div>© {new Date().getFullYear()} SP Express</div>
            </li>
            <li>
              <span className="u-dim">{t('footer.design')}</span>
              <div>
                <a href="/polityka-prywatnosci">sj</a>
              </div>
            </li>
            <li>
              <span className="u-dim">{t('footer.downloads')}</span>
              <div className="footer__downloads">
                <a
                  className="footer__dl"
                  href="/download/pp.pdf"
                  target="_blank"
                  rel="noreferrer"
                  aria-label={t('footer.privacy')}
                  title={t('footer.privacy')}
                >
                  <PlagiarismIcon fontSize="large" />
                </a>

                <a
                  className="footer__dl"
                  href="/download/reg.pdf"
                  target="_blank"
                  rel="noreferrer"
                  aria-label={t('footer.terms')}
                  title={t('footer.terms')}
                >
                  <DescriptionIcon fontSize="large" />
                </a>

                <a
                  className="footer__dl"
                  href="/download/katalog.pdf"
                  target="_blank"
                  rel="noreferrer"
                  aria-label={t('footer.catalog')}
                  title={t('footer.catalog')}
                >
                  <RequestQuoteIcon fontSize="large" />
                </a>
              </div>
            </li>
          </ul>
        </div>

        <div className="footer__col">
          <h4 className="footer__title">{t('footer.language')}</h4>
          <LanguagePicker value={lang} onChange={changeLang} options={LANGS} />
          <p className="footer__lang-note u-dim">{t('footer.remember')}</p>
        </div>
      </div>
    </footer>
  );
}
