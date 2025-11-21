// src/components/ServicesOverview.jsx
import { motion } from 'framer-motion';
import '../styles/ServicesOverview.scss';

const SECTIONS = [
  {
    id: 'about-core',
    order: '01',
    label: 'O nas',
    title: 'Kim jesteśmy jako SPX Logistics',
    description:
      'Jesteśmy komplementarnym operatorem logistycznym dla nadawców masowych i e-commerce. Łączymy różne kanały doręczeń w jedną, przewidywalną infrastrukturę dopasowaną do Twoich wolumenów.',
    image: '/services/about-core.jpg',
  },
  {
    id: 'postal',
    order: '02',
    label: 'Przesyłki pocztowe',
    title: 'Duże wolumeny listów i przesyłek ekonomicznych',
    description:
      'Obsługujemy kampanie pocztowe, przesyłki ekonomiczne i listy masowe. Kontrolujemy SLA, wolumeny i koszty jednostkowe, tak aby każda wysyłka była policzalna i raportowalna.',
    image: '/services/postal.jpg',
  },
  {
    id: 'courier',
    order: '03',
    label: 'Przesyłki kurierskie',
    title: 'Express delivery dla e-commerce i B2B',
    description:
      'Integrujemy wielu przewoźników kurierskich w jednym środowisku. System automatycznie dobiera najlepszą usługę pod kraj, wagę i czas doręczenia, a Ty widzisz wszystko w jednym panelu.',
    image: '/services/courier.jpg',
  },
  {
    id: 'network',
    order: '04',
    label: 'Our Network',
    title: 'Europejska sieć operatorów i hubów',
    description:
      'Budujemy sieć magazynów, sortowni i operatorów w Europie. Dzięki temu możesz skalować sprzedaż cross-border bez konieczności budowania własnej infrastruktury logistycznej.',
    image: '/services/network.jpg',
  },
  {
    id: 'addons',
    order: '05',
    label: 'Usługi dodatkowe',
    title: 'Fulfillment, zwroty, raportowanie',
    description:
      'Ogarniamy to, co dzieje się z przesyłką przed i po doręczeniu: fulfillment, pakowanie, etykietowanie, obsługę zwrotów oraz szczegółowe raporty dopasowane do Twoich KPI.',
    image: '/services/addons.jpg',
  },
  {
    id: 'contact',
    order: '06',
    label: 'Kontakt',
    title: 'Konfiguracje dopasowane do projektu',
    description:
      'Potrzebujesz setupu pod konkretny kraj, branżę lub wolumen? Skontaktuj się z nami – zespół SPX przygotuje konfigurację usług i operatorów dopasowaną do Twojego case’u.',
    image: '/services/contact.jpg',
  },
];

const rowVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.05 + i * 0.08,
      duration: 0.45,
      ease: 'easeOut',
    },
  }),
};

function ServicesOverview() {
  return (
    <main className="services-page">
      <header className="services-page__hero">
        <p className="services-page__eyebrow">Usługi SPX</p>
        <h1 className="services-page__title">Co dokładnie dla Ciebie robimy.</h1>
        <p className="services-page__lead">
          Poniżej znajdziesz rozwinięcie kluczowych obszarów z sekcji „O nas” – od przesyłek
          pocztowych, przez kurierskie, po naszą sieć i usługi dodatkowe.
        </p>
      </header>

      <section className="services-page__timeline">
        <div className="services-page__rail" />

        {SECTIONS.map((section, index) => {
          const isLeft = index % 2 === 0;

          return (
            <motion.article
              key={section.id}
              className={`services-page__row services-page__row--${isLeft ? 'left' : 'right'}`}
              id={section.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
              custom={index}
              variants={rowVariants}
            >
              {/* Kolumna z numerem + linią */}
              <div className="services-page__marker">
                <span className="services-page__order">{section.order}</span>
                <span className="services-page__mini-line" />
              </div>

              {/* Karta z treścią + obrazkiem */}
              <div className="services-page__content">
                <div className="services-page__text">
                  <p className="services-page__label">{section.label}</p>
                  <h2 className="services-page__section-title">{section.title}</h2>
                  <p className="services-page__description">{section.description}</p>
                </div>

                <div className="services-page__media">
                  <div className="services-page__image-frame">
                    <img src={section.image} alt={section.title} className="services-page__image" />
                  </div>
                </div>
              </div>
            </motion.article>
          );
        })}
      </section>
    </main>
  );
}

export default ServicesOverview;
