import "../styles/ExtraServices.scss";

const SERVICES = [
  {
    title: "LitePack",
    desc: "Usługa kurierska stworzona z myślą o wysyłce małych i lekkich przesyłek.",
    href: "https://sp-express.pl/litepack",
    status: "available",
  },
  {
    title: "Palety",
    desc: "Szybki i niezawodny transport palet w całej Polsce.",
    href: "https://sp-express.pl/palety",
    status: "available",
  },
  {
    title: "In progress",
    desc: "Nowa usługa SPX w przygotowaniu.",
    href: null,
    status: "soon",
  },
];

// pojedynczy kafelek (karta usługi)
function ServiceCard({ svc }) {
  const { title, desc, href, status } = svc;
  const Tag = href ? "a" : "div";

  return (
    <Tag
      className={
        "svc3dCard" + (status === "soon" ? " svc3dCard--soon" : "")
      }
      {...(href ? { href } : {})}
    >
      <div className="svc3dCard__head">
        <span className="svc3dCard__title">{title}</span>

        {status === "soon" ? (
          <span className="svc3dCard__badge">Coming Soon</span>
        ) : (
          <span className="svc3dCard__arrow" aria-hidden="true">
            →
          </span>
        )}
      </div>

      <p className="svc3dCard__desc">{desc}</p>
    </Tag>
  );
}

export default function ServicesCarousel3D() {
  // mamy dokładnie 3 twarze na cylindrze
  // index 0 -> kąt 0deg
  // index 1 -> 120deg
  // index 2 -> 240deg
  // potem CSS animuje cały cylinder .svc3d__ring

  return (
    <section className="svc3d" aria-labelledby="svc3d-heading">
      <div className="svc3d__inner">
        <h2 id="svc3d-heading" className="svc3d__title">
          Nasze dodatkowe projekty!
        </h2>

        <div className="svc3d__scene">
          <div className="svc3d__ring">
            {SERVICES.map((svc, i) => (
              <div
                key={i}
                className={`svc3d__face svc3d__face--${i}`}
              >
                <ServiceCard svc={svc} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
