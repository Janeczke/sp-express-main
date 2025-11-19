// src/components/LangSwitch.jsx
import { useEffect, useState } from 'react';
import i18n from '../i18n';
import '../styles/LangSwitch.scss';

const LANGS = [
  { code: 'pl', label: 'PL' },
  { code: 'en', label: 'EN' },
];

export default function LangSwitch({ className = '' }) {
  const [lng, setLng] = useState((i18n.language || 'pl').split('-')[0]);

  useEffect(() => {
    const onChange = (l) => setLng((l || 'pl').split('-')[0]);
    i18n.on('languageChanged', onChange);
    return () => i18n.off('languageChanged', onChange);
  }, []);

  const change = (code) => {
    const next = code.split('-')[0];
    localStorage.setItem('lang', next);
    i18n.changeLanguage(next);
  };

  return (
    <div className={`langswitch ${className}`}>
      <div className="langswitch__label"></div>

      <div className="langswitch__buttons">
        {LANGS.map((l) => (
          <button
            key={l.code}
            className={`langswitch__btn ${lng === l.code ? 'is-active' : ''}`}
            onClick={() => change(l.code)}
            aria-pressed={lng === l.code}
          >
            {l.label}
          </button>
        ))}
      </div>
    </div>
  );
}
