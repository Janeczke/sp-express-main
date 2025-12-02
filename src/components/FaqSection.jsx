// src/components/FaqSection.jsx
import { useState } from 'react';
import '../styles/FaqSection.scss';

const FAQ_ITEMS = [
  {
    id: 'who',
    question: 'Czym dokładnie zajmuje się SPX Logistics?',
    answer:
      'Jesteśmy komplementarnym operatorem logistycznym dla nadawców masowych i e-commerce. Łączymy przesyłki pocztowe, kurierskie i sieć operatorów w jedną, przewidywalną infrastrukturę z raportowaniem i rozliczeniami w jednym miejscu.',
  },
  {
    id: 'volumes',
    question: 'Od jakich wolumenów zaczynamy współpracę?',
    answer:
      'Najczęściej współpracujemy z firmami wysyłającymi od kilku tysięcy przesyłek miesięcznie wzwyż, ale przy ciekawych projektach rozważamy także niższe wolumeny – ważniejsza jest powtarzalność i możliwość skalowania.',
  },
  {
    id: 'integration',
    question: 'Jak wygląda integracja z systemami klienta?',
    answer:
      'Dostarczamy gotowe integracje poprzez API, pliki wymiany lub dedykowane konektory do popularnych platform e-commerce. Wspólnie ustalamy, jakie dane mają być wymieniane i w jakiej częstotliwości.',
  },
  {
    id: 'sla',
    question: 'Czy mogę porównywać SLA i koszty różnych przewoźników w jednym panelu?',
    answer:
      'Tak. W panelu SPX widzisz SLA, czasy doręczeń, statusy i koszty dla różnych operatorów w jednym widoku. Dzięki temu możesz szybko podejmować decyzje, komu powierzyć dany wolumen.',
  },
  {
    id: 'start',
    question: 'Jak wygląda start współpracy krok po kroku?',
    answer:
      'Zaczynamy od analizy wolumenów i obecnych kosztów, dobieramy mix usług i przewoźników, przygotowujemy integrację, a następnie uruchamiamy pilotaż. Po jego zakończeniu dopinamy docelową konfigurację i raportowanie.',
  },
];

export default function FaqSection() {
  const [activeId, setActiveId] = useState(FAQ_ITEMS[0].id);

  const toggleItem = (id) => {
    setActiveId((current) => (current === id ? null : id));
  };

  return (
    <section className="faq" id="faq">
      <div className="faq__inner">
        <header className="faq__header">
          <p className="faq__eyebrow">FAQ</p>
          <h2 className="faq__title">Najczęściej zadawane pytania</h2>
        </header>

        <div className="faq__card">
          {FAQ_ITEMS.map((item) => {
            const isActive = item.id === activeId;

            return (
              <div key={item.id} className={`faq__item ${isActive ? 'faq__item--active' : ''}`}>
                <button
                  type="button"
                  className="faq__question"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isActive}
                >
                  <span className="faq__question-text">{item.question}</span>
                  <span
                    className={`faq__icon ${isActive ? 'faq__icon--open' : ''}`}
                    aria-hidden="true"
                  />
                </button>

                {/* wrapper do animacji wysokości */}
                <div className="faq__answer-wrapper" aria-hidden={!isActive}>
                  <div className="faq__answer">
                    <p>{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
