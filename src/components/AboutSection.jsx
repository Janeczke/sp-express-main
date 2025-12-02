// src/components/AboutSection.jsx
import { motion } from 'framer-motion';
import '../styles/AboutSection.scss';

const PILLARS = [
  {
    id: 'about-core',
    label: 'O nas',
    tag: '01',
    description:
      'Partner dla nadawców masowych i e-commerce. Projektujemy logistykę tak, aby była przewidywalna, skalowalna i zrównoważona.',
  },
  {
    id: 'network',
    label: 'Our Network',
    tag: '02',
    description:
      'Sieć operatorów i magazynów w Europie. Łączymy lokalnych dostawców w jedno spójne środowisko logistyczne.',
  },
  {
    id: 'addons',
    label: 'Usługi dodatkowe',
    tag: '03',
    description:
      'Fulfillment, etykietowanie, zwroty, raportowanie. Wszystko, co dzieje się z przesyłką zanim i po tym jak ją wyślemy.',
  },
];

// 🔥 otwieramy /services w TEJ SAMEJ karcie
const handleLearnMore = (targetId) => {
  window.location.href = `/services#${targetId}`;
};

const containerVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
};

const cardsVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.1 + i * 0.07,
      duration: 0.45,
      ease: 'easeOut',
    },
  }),
};

function AboutSection() {
  return (
    <section id="about" className="about-section">
      {/* 🔷 cała sekcja jako jedna karta, tak jak CoreServices */}
      <div className="about-section__inner">
        {/* Intro */}
        <motion.div
          className="about-section__header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          variants={containerVariants}
        >
          <div className="about-section__label-row">
            <span className="about-section__eyebrow">O nas</span>
          </div>

          <div className="about-section__header-grid">
            <div className="about-section__title-block">
              <h2 className="about-section__title">
                Tworzymy logistykę,
                <span className="about-section__title-highlight">
                  {' '}
                  która rośnie razem z Twoim wolumenem.
                </span>
              </h2>
              <p className="about-section__lead">
                SPX Logistics specjalizuje się w obsłudze nadawców masowych – od poczty adresowej po
                przesyłki kurierskie w e-commerce. Łączymy operatorów i lokalne sieci dostawców w
                spójny, europejski ekosystem doręczeń.
              </p>
            </div>

            <div className="about-section__text-block">
              <p>
                Zaczynaliśmy od klasycznych przesyłek pocztowych. Dziś jako komplementarny operator
                logistyczny obsługujemy zarówno wysyłki listowe, jak i paczkowe – dla firm, które
                liczą swoje wolumeny w tysiącach przesyłek miesięcznie.
              </p>
              <p>
                Naszym celem jest logistyka, która nie tylko „dojeżdża na czas”, ale też realnie
                ogranicza wpływ na środowisko. Optymalizujemy trasy, konsolidujemy wolumeny,
                dobieramy właściwe serwisy i operatorów tak, aby kampanie wysyłkowe były efektywne
                kosztowo i klimatycznie.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Karty */}
        <motion.div
          className="about-section__grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {PILLARS.map((pillar, index) => (
            <motion.article
              key={pillar.id}
              className="about-section__card"
              custom={index}
              variants={cardsVariants}
              whileHover={{ y: -6, scale: 1.02 }}
              whileTap={{ scale: 0.99 }}
            >
              <div className="about-section__card-header">
                <span className="about-section__card-tag">{pillar.tag}</span>
                <span className="about-section__card-pill">{pillar.label}</span>
              </div>

              <p className="about-section__card-description">{pillar.description}</p>

              <button
                type="button"
                className="about-section__card-footer"
                onClick={() => handleLearnMore(pillar.id)}
              >
                <span className="about-section__card-dot" />
                <span className="about-section__card-hint">Dowiedz się więcej</span>
              </button>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default AboutSection;
