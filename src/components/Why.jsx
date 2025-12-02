// src/components/SenderProblems.jsx
import '../styles/Why.scss';

const PROBLEMS = [
  'Rosnące koszty jednostkowe',
  'Brak przejrzystości SLA',
  'Ręczna praca operacyjna',
  'Rozsypane dane i raporty',
  'Piki wolumenów w szczytach sezonu',
];

const POINTS = [
  'Koszt wysyłki zmienia się wraz z wolumenem, sezonowością i dostępnością przewoźników.',
  'Trudno porównać SLA, czas doręczenia i jakość różnych operatorów w jednym widoku.',
  'Duża część pracy operacyjnej odbywa się ręcznie – importy plików, etykiety, reklamacje.',
];

const EXTRA_POINTS = [
  'Dane o statusach, zwrotach i reklamacjach są rozsiane po wielu systemach.',
  'Brakuje miejsca, w którym można policzyć marżę i efektywność całej logistyki.',
];

function SenderProblems() {
  return (
    <section className="sender-problems" id="sender-problems">
      <div className="sender-problems__inner">
        {/* LEWA STRONA */}
        <div className="sender-problems__content">
          <p className="sender-problems__eyebrow">Wyzwania nadawców masowych</p>

          <h2 className="sender-problems__title">
            Gdzie logistyka <span>zaczyna się sypać</span> przy dużych wolumenach?
          </h2>

          <p className="sender-problems__lead">
            Przy tysiącach przesyłek miesięcznie liczy się nie tylko cena za paczkę, ale też
            przewidywalność, automatyzacja i dostęp do danych w jednym miejscu.
          </p>

          <div className="sender-problems__lists">
            <ul className="sender-problems__list">
              {POINTS.map((point) => (
                <li key={point} className="sender-problems__list-item">
                  <span className="sender-problems__bullet" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <ul className="sender-problems__list sender-problems__list--secondary">
              {EXTRA_POINTS.map((point) => (
                <li key={point} className="sender-problems__list-item">
                  <span className="sender-problems__bullet sender-problems__bullet--ghost" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* PRAWA STRONA – KOLOROWE PIGUŁKI */}
        <div className="sender-problems__pills">
          {PROBLEMS.map((text, index) => (
            <div key={text} className={`sender-problems__pill sender-problems__pill--${index + 1}`}>
              {text}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SenderProblems;
