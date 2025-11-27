// src/components/CoreServices.jsx
import '../styles/CoreServices.scss';

const SERVICES = [
  {
    id: 'postal',
    tag: '01',
    label: 'Przesyłki pocztowe',
    title: 'Poczta masowa zaprojektowana dla e-commerce.',
    points: [
      'Obsługa listów i przesyłek ekonomicznych w dużych wolumenach.',
      'Stałe stawki i kontrola kosztu jednostkowego przy kampaniach wysyłkowych.',
      'Sortowanie, zwroty, reklamacje – w jednym, spójnym procesie.',
    ],
  },
  {
    id: 'courier',
    tag: '02',
    label: 'Przesyłki kurierskie',
    title: 'Express delivery krajowe i międzynarodowe.',
    points: [
      'Integracje z wieloma przewoźnikami kurierskimi w jednym panelu.',
      'Automatyczny wybór najlepszej usługi pod kraj, wagę i SLA.',
      'Pełne śledzenie przesyłek i raporty jakości doręczeń.',
    ],
  },
  {
    id: 'network',
    tag: '03',
    label: 'Our Network',
    title: 'Sieć operatorów i magazynów w Europie.',
    points: [
      'Łączymy lokalnych dostawców w jedno środowisko logistyczne.',
      'Możesz wysyłać na wiele rynków, mając jedno rozliczenie i raportowanie.',
      'Konsolidacja wolumenów – lepsze stawki i mniejszy ślad środowiskowy.',
    ],
  },
  {
    id: 'addons',
    tag: '04',
    label: 'Usługi dodatkowe',
    title: 'Wszystko, co dzieje się z przesyłką przed i po doręczeniu.',
    points: [
      'Fulfillment, pakowanie, etykietowanie i obsługa zwrotów.',
      'Raporty, analityka, dedykowane eksporty danych do Twoich systemów.',
      'Konfiguracje pod konkretne projekty i kampanie.',
    ],
  },
];

function goToServicesSection(targetId) {
  // przejście do /services z kotwicą – w tej samej karcie
  window.location.href = `/services#${targetId}`;
}

export default function CoreServices() {
  return (
    <section className="core-services" id="core-services">
      <div className="core-services__inner">
        <header className="core-services__header">
          <p className="core-services__eyebrow">Usługi SPX</p>
          <h2 className="core-services__title">
            Co dokładnie robimy
            <span> dla masowych nadawców.</span>
          </h2>
          <p className="core-services__lead">
            Łączymy przesyłki pocztowe, kurierskie, sieć operatorów i usługi dodatkowe w jedno
            środowisko – tak, żebyś miał pełną kontrolę nad wolumenami, SLA i kosztami.
          </p>
        </header>

        <div className="core-services__grid">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className={`core-services__card core-services__card--${service.id}`}
            >
              <div className="core-services__card-meta">
                <span className="core-services__card-tag">{service.tag}</span>
                <span className="core-services__card-pill">{service.label}</span>
              </div>

              <h3 className="core-services__card-title">{service.title}</h3>

              <ul className="core-services__card-list">
                {service.points.map((point) => (
                  <li key={point} className="core-services__card-item">
                    <span className="core-services__dot" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="core-services__addons">
          <p className="core-services__addons-label">
            Dla wybranych projektów obsługujemy również:
          </p>
          <div className="core-services__chips">
            <a
              href="https://sp-express.pl/litepack/"
              target="_blank"
              rel="noreferrer"
              className="core-services__chip"
            >
              LitePack – małe przesyłki o niskiej wadze
            </a>
            <a
              href="https://sp-express.pl/palety/"
              target="_blank"
              rel="noreferrer"
              className="core-services__chip"
            >
              Palety – usługa transportu palet
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
