// src/components/Hero.jsx
import '../styles/Hero.scss';
import Meteors from './Meteors';
import Particles from './Particles';

export default function Hero() {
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
            placeholder="Opisz, czego potrzebujesz… (np. wycena, fulfillment, zwroty)"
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
