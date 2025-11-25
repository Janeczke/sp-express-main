// src/components/ServicesOverview.jsx
import '../styles/ServicesOverview.scss';

const SECTIONS = [
  {
    id: 'about-core',
    order: '01',
    label: 'O nas',
    title: 'Kim jesteśmy jako SPX Logistics',
    description:
      'Jesteśmy komplementarnym operatorem logistycznym dla nadawców masowych i e-commerce. Łączymy różne kanały doręczeń w jedną, przewidywalną infrastrukturę dopasowaną do Twoich wolumenów.',
    imageSrc: '/assets/services/about-core.jpg',
    imageAlt: 'Kim jesteśmy jako SPX Logistics',
  },
  {
    id: 'postal',
    order: '02',
    label: 'Przesyłki pocztowe',
    title: 'Duże wolumeny listów i przesyłek ekonomicznych',
    description:
      'Obsługujemy kampanie pocztowe, przesyłki ekonomiczne i listy masowe. Kontrolujemy SLA, wolumeny i koszty jednostkowe tak, aby każda wysyłka była policzalna i raportowalna.',
    imageSrc: '/assets/services/postal.jpg',
    imageAlt: 'Duże wolumeny listów i przesyłek ekonomicznych',
  },
  {
    id: 'courier',
    order: '03',
    label: 'Przesyłki kurierskie',
    title: 'Express delivery dla e-commerce i B2B',
    description:
      'Integrujemy wielu przewoźników kurierskich w jednym środowisku. System automatycznie dobiera najlepszą usługę pod kraj, wagę, czas doręczenia i Twoje wymagania serwisowe.',
    imageSrc: '/assets/services/courier.jpg',
    imageAlt: 'Express delivery dla e-commerce i B2B',
  },
  {
    id: 'network',
    order: '04',
    label: 'Our Network',
    title: 'Sieć operatorów i magazynów',
    description:
      'Budujemy sieć lokalnych dostawców i centrów logistycznych w Europie. Dzięki temu możesz łączyć różne rynki w ramach jednej, spójnej infrastruktury raportowej i rozliczeniowej.',
    imageSrc: '/assets/services/network.jpg',
    imageAlt: 'Sieć operatorów i magazynów',
  },
  {
    id: 'addons',
    order: '05',
    label: 'Usługi dodatkowe',
    title: 'Fulfillment, zwroty, raporty',
    description:
      'Przygotowanie przesyłek, etykietowanie, integracje, obsługa zwrotów, raportowanie – wszystko, co dzieje się z paczką zanim i po tym, jak ją wyślemy.',
    imageSrc: '/assets/services/addons.jpg',
    imageAlt: 'Usługi dodatkowe w SPX',
  },
  {
    id: 'contact',
    order: '06',
    label: 'Kontakt',
    title: 'Konfiguracja pod Twój projekt',
    description:
      'Masz konkretny wolumen, kraj lub model biznesowy? Przygotujemy konfigurację serwisów, SLA i raportów pod Twoje wymagania – tak, żeby można to było skalować.',
    imageSrc: '/assets/services/contact.jpg',
    imageAlt: 'Kontakt z zespołem SPX',
  },
];

export default function ServicesOverview() {
  return (
    <main className="services-page">
      {/* HERO */}
      <section className="services-page__hero">
        <p className="services-page__eyebrow">Usługi SPX</p>
        <h1 className="services-page__title">Co dokładnie dla Ciebie robimy.</h1>
        <p className="services-page__lead">
          Poniżej znajdziesz rozwinięcie kluczowych obszarów z sekcji „O nas” – od przesyłek
          pocztowych, przez kurierskie, po naszą sieć i usługi dodatkowe.
        </p>
      </section>

      {/* TIMELINE */}
      <section className="services-page__timeline">
        <div className="services-page__rail" />

        {SECTIONS.map((section, index) => {
          const isLeft = index % 2 === 0;

          return (
            <article
              key={section.id}
              id={section.id} // ważne: kotwica dla /services#id
              className={`services-page__row services-page__row--${isLeft ? 'left' : 'right'}`}
            >
              {/* Marker z numerkiem */}
              <div className="services-page__marker">
                <span className="services-page__order">{section.order}</span>
                <span className="services-page__mini-line" />
              </div>

              {/* Karta */}
              <div className="services-page__content">
                <div className="services-page__text">
                  <p className="services-page__label">{section.label}</p>
                  <h2 className="services-page__section-title">{section.title}</h2>
                  <p className="services-page__description">{section.description}</p>
                </div>

                <div className="services-page__media">
                  <div className="services-page__image-frame">
                    <img
                      className="services-page__image"
                      src={section.imageSrc}
                      alt={section.imageAlt}
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </main>
  );
}
