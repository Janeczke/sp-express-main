// src/components/Hero.jsx
import { useEffect, useState } from 'react';
import '../styles/Hero.scss';
import Meteors from './Meteors';
import Particles from './Particles';

export default function Hero() {
  // --- ROTUJĄCE PLACEHOLDERY ---
  const SUGGESTIONS = [
    'Opisz, czego potrzebujesz…',
    'Np. wycena dla masowych nadawców',
    'Np. fulfillment + obsługa zwrotów',
    'Np. analiza kosztów wysyłek',
  ];

  const [suggestionIndex, setSuggestionIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // --- Typewriter effect ---
  useEffect(() => {
    const full = SUGGESTIONS[suggestionIndex];

    const speed = isDeleting ? 55 : 95; // trochę spokojniej
    const pauseAfterDone = 2000; // dłużej wyświetla pełne zdanie
    const pauseAfterDelete = 600; // więcej oddechu między zdaniami

    let timeout;

    if (!isDeleting && typedText === full) {
      // skończył pisać → chwila pauzy
      timeout = setTimeout(() => setIsDeleting(true), pauseAfterDone);
    } else if (isDeleting && typedText === '') {
      // skasował całe → przeskok na kolejne
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setSuggestionIndex((i) => (i + 1) % SUGGESTIONS.length);
      }, pauseAfterDelete);
    } else {
      // pisanie / kasowanie po 1 znaku
      timeout = setTimeout(() => {
        setTypedText((prev) =>
          isDeleting ? full.slice(0, prev.length - 1) : full.slice(0, prev.length + 1)
        );
      }, speed);
    }

    return () => clearTimeout(timeout);
  }, [typedText, isDeleting, suggestionIndex]);

  // ✅ FIX na glitch: jak kasuje, nie pokazujemy całego zdania z tablicy
  const currentPlaceholder = typedText;

  return (
    <section className="hero" id="hero" aria-labelledby="hero-title">
      {/* Efekty w tle */}
      <Particles />
      <Meteors />

      {/* PLANETA / HORYZONT */}
      <div className="hero__planet" aria-hidden="true" />

      {/* Treść */}
      <div className="hero__content">
        <h1 id="hero-title" className="hero__title">
          All Sender Needs In
          <br />
          One Place.
        </h1>

        <p className="hero__subtitle">Komplementarny operator logistyczny dla masowych nadawców.</p>

        <form
          className="hero__prompt"
          role="search"
          aria-label="Pole polecenia"
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            className="hero__input"
            type="text"
            placeholder={currentPlaceholder}
            aria-label="Wpisz polecenie"
          />

          <button className="hero__submit" type="submit">
            Wyślij
          </button>
        </form>
      </div>
    </section>
  );
}
