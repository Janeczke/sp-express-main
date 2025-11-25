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
    id: 'postal',
    label: 'Przesyłki pocztowe',
    tag: '02',
    description:
      'Obsługa listów i przesyłek ekonomicznych w dużych wolumenach – z pełną kontrolą SLA i kosztu jednostkowego.',
  },
  {
    id: 'courier',
    label: 'Przesyłki kurierskie',
    tag: '03',
    description:
      'Ekspresowe doręczenia krajowe i międzynarodowe. Integracje z kurierami i automatyzacja wyboru najlepszej trasy.',
  },
  {
    id: 'network',
    label: 'Our Network',
    tag: '04',
    description:
      'Sieć operatorów i magazynów w Europie. Łączymy lokalnych dostawców w jedno spójne środowisko logistyczne.',
  },
  {
    id: 'addons',
    label: 'Usługi dodatkowe',
    tag: '05',
    description:
      'Fulfillment, etykietowanie, zwroty, raportowanie. Wszystko, co dzieje się z przesyłką zanim i po tym jak ją wyślemy.',
  },
  {
    id: 'contact',
    label: 'Kontakt',
    tag: '06',
    description:
      'Potrzebujesz konfiguracji pod konkretny projekt? Skontaktuj się z nami – zespół SPX zaproponuje gotowy setup.',
  },
];

// 🔥 FUNKCJA OD KLIKANIA "DOWIEDZ SIĘ WIĘCEJ"
const handleLearnMore = (targetId) => {
  const url = `${window.location.origin}/services#${targetId}`;
  window.open(url, '_blank');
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
            <span className="about-section__accent-bar" />
            <span className="about-section__eyebrow">O nas</span>
          </div>

          <div className="about-section__header-grid">
            <div className="about-section__title-block">
              <h2 className="about-section__title">
                Logistyka zaprojektowana
                <span className="about-section__title-highlight"> dla nadawców masowych.</span>
              </h2>
              <p className="about-section__lead">
                SPX Logistics łączy świat przesyłek pocztowych, kurierskich i sieci operatorów w
                jedną, przewidywalną infrastrukturę. Skupiamy się na tym, aby każda wysyłka była
                policzalna, raportowalna i skalowalna.
              </p>
            </div>

            <div className="about-section__text-block">
              <p>
                Zaczynaliśmy od obsługi klasycznych przesyłek pocztowych. Dziś działamy jako
                komplementarny operator logistyczny dla e-commerce i biznesu, który wysyła tysiące
                paczek miesięcznie.
              </p>
              <p>
                Naszą ambicją jest budowa sieci, która łączy najlepszych dostawców, a jednocześnie
                ogranicza wpływ logistyki na środowisko – poprzez optymalizację tras, konsolidację
                wolumenów i dobór właściwych usług.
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

              {/* 🔥 PRZYCISK — działa */}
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
