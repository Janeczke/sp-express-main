// src/components/ClientPanel.jsx
import '../styles/ClientPanel.scss';

export default function ClientPanel() {
  return (
    <section className="client-panel" id="client-panel">
      <div className="client-panel__inner">
        {/* LEWA STRONA – tekst / opis */}
        <div className="client-panel__content">
          <p className="client-panel__eyebrow">Nowoczesny panel klienta</p>

          <h2 className="client-panel__title">
            Jedno miejsce do zarządzania <span>wolumenami i kosztami.</span>
          </h2>

          <p className="client-panel__lead">
            Panel SPX łączy przesyłki kurierskie i pocztowe w jednym środowisku – z podglądem
            statusów, SLA, kosztu jednostkowego i raportów. Dzięki temu wiesz, jak działa Twoja
            logistyka, bez przeklikiwania się przez systemy przewoźników.
          </p>

          <ul className="client-panel__list">
            <li className="client-panel__list-item">
              <span className="client-panel__bullet" />
              <span>
                Podgląd wszystkich kanałów doręczeń w jednym widoku – kurier, poczta, projekty
                specjalne.
              </span>
            </li>
            <li className="client-panel__list-item">
              <span className="client-panel__bullet" />
              <span>
                Kontrola SLA, statusów i zwrotów – z możliwością filtrowania po kampanii, nadawcy
                czy kraju.
              </span>
            </li>
            <li className="client-panel__list-item">
              <span className="client-panel__bullet" />
              <span>
                Raporty kosztowe i wolumenowe – pomocne przy negocjacji stawek i planowaniu sezonu.
              </span>
            </li>
          </ul>
        </div>

        {/* PRAWA STRONA – „screen” panelu */}
        <div className="client-panel__visual">
          <div className="client-panel__screen">
            {/* Możesz tu podmienić na prawdziwy screenshot panelu */}
            <div className="client-panel__screen-header">
              <span className="client-panel__dot client-panel__dot--red" />
              <span className="client-panel__dot client-panel__dot--yellow" />
              <span className="client-panel__dot client-panel__dot--green" />
              <span className="client-panel__screen-title">SPX Logistics – Panel klienta</span>
            </div>

            <div className="client-panel__screen-body">
              <div className="client-panel__screen-left">
                <div className="client-panel__mini-card client-panel__mini-card--green">
                  <p className="client-panel__mini-label">Dzisiejsze wysyłki</p>
                  <p className="client-panel__mini-value">12 480</p>
                  <p className="client-panel__mini-meta">+18% vs ostatni tydzień</p>
                </div>

                <div className="client-panel__mini-card client-panel__mini-card--blue">
                  <p className="client-panel__mini-label">Średni koszt / przesyłkę</p>
                  <p className="client-panel__mini-value">8,42 zł</p>
                  <p className="client-panel__mini-meta">po wszystkich przewoźnikach</p>
                </div>
              </div>

              <div className="client-panel__screen-right">
                <div className="client-panel__chart-placeholder">
                  <span className="client-panel__chart-label">Wolumen miesiąc do miesiąca</span>
                  <div className="client-panel__chart-bars">
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                  </div>
                </div>

                <div className="client-panel__tags">
                  <span className="client-panel__tag">Kurier</span>
                  <span className="client-panel__tag">Poczta</span>
                  <span className="client-panel__tag">Zwroty</span>
                  <span className="client-panel__tag">Raporty</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* GRID FUNKCJI + projekty dodatkowe */}
      <div className="client-panel__features">
        <div className="client-panel__features-inner">
          <div className="client-panel__feature">
            <div className="client-panel__feature-icon">⚙️</div>
            <h3 className="client-panel__feature-title">Elastyczne konfiguracje</h3>
            <p className="client-panel__feature-text">
              Profile dla kampanii, sklepów i rynków – osobne SLA, przewoźnicy i raporty.
            </p>
          </div>

          <div className="client-panel__feature">
            <div className="client-panel__feature-icon">📦</div>
            <h3 className="client-panel__feature-title">Kurier i poczta w jednym</h3>
            <p className="client-panel__feature-text">
              Obsługujemy zarówno przesyłki kurierskie, jak i listowe, z jednego panelu.
            </p>
          </div>

          <div className="client-panel__feature">
            <div className="client-panel__feature-icon">📊</div>
            <h3 className="client-panel__feature-title">Raporty i eksporty</h3>
            <p className="client-panel__feature-text">
              Dane gotowe do controllingu – CSV, XLSX i automatyczne wysyłki pod wskazane osoby.
            </p>
          </div>

          <div className="client-panel__feature">
            <div className="client-panel__feature-icon">🔌</div>
            <h3 className="client-panel__feature-title">Integracje</h3>
            <p className="client-panel__feature-text">
              Łączymy panel z Twoimi systemami e-commerce, ERP i WMS, żeby unikać ręcznej pracy.
            </p>
          </div>
        </div>

        <div className="client-panel__extra">
          <p className="client-panel__extra-label">
            Dla wybranych projektów obsługujemy także rozwiązania specjalne:
          </p>
          <div className="client-panel__extra-tags">
            <a
              className="client-panel__extra-tag"
              href="https://sp-express.pl/palety/"
              target="_blank"
              rel="noreferrer"
            >
              Palety
            </a>
            <a
              className="client-panel__extra-tag"
              href="https://sp-express.pl/litepack/"
              target="_blank"
              rel="noreferrer"
            >
              LitePack
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
