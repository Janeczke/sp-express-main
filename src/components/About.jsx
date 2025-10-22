import { useEffect, useRef, useState } from "react";
import "../styles/About.scss";
import { useTranslation, Trans } from "react-i18next";

function useInViewOnce(options) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      options
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [options]);

  return [ref, inView];
}

function Stat({ target, label, play, duration = 3000 }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!play) return;
    let start = 0;
    const stepMs = 20;
    const steps = Math.max(1, Math.floor(duration / stepMs));
    const increment = target / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        clearInterval(timer);
        setCount(target);
      } else {
        setCount(Math.floor(start));
      }
    }, stepMs);

    return () => clearInterval(timer);
  }, [play, target, duration]);

  return (
    <div className="stat">
      <div className="stat__number">{count}</div>
      <div className="stat__label">{label}</div>
    </div>
  );
}

function FlipCard({ front, back, icon }) {
  const [flipped, setFlipped] = useState(false);
  const toggle = () => setFlipped((v) => !v);

  return (
    <article
      className={`flip ${flipped ? "is-flipped" : ""}`}
      onClick={toggle}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && toggle()}
      role="button"
      tabIndex={0}
      aria-pressed={flipped}
    >
      <div className="flip__inner">
        <div className="flip__face flip__face--front">
          {icon && <div className="flip__icon">{icon}</div>}
          <h4>{front}</h4>
        </div>
        <div className="flip__face flip__face--back">
          <p>{back}</p>
        </div>
      </div>
    </article>
  );
}

export default function About() {
  const { t } = useTranslation();

  const [statsRef, statsInView] = useInViewOnce({
    threshold: 0.2,
    rootMargin: "0px 0px -10% 0px",
  });
  const [aboutRef, aboutInView] = useInViewOnce({ threshold: 0.2 });

  return (
    <section className="about" id="about">
      <div
        className={`about__container ${aboutInView ? "is-visible" : ""}`}
        ref={aboutRef}
      >
        <div className="about__col about__col--left">
          <h1>{t("about.title")}</h1>
          <p>
            <Trans i18nKey="about.left.p1" components={{ bold: <strong /> }} />
          </p>
        </div>

        <div className="about__col about__col--right">
          <p>
            <Trans i18nKey="about.right.p1" components={{ bold: <strong /> }} />
          </p>
          <p>
            <Trans i18nKey="about.right.p2" components={{ bold: <strong /> }} />
          </p>
          <p>
            <Trans i18nKey="about.right.p3" components={{ bold: <strong /> }} />
          </p>
        </div>
      </div>

      {/* KARTY */}
      <div className="about__features">
        <FlipCard
          icon={<img src="/icons/trending.svg" alt="" />}
          front={t("about.features.0.title")}
          back={t("about.features.0.text")}
        />
        <FlipCard
          icon={<img src="/icons/innovation.svg" alt="" />}
          front={t("about.features.1.title")}
          back={t("about.features.1.text")}
        />
        <FlipCard
          icon={<img src="/icons/handshake.svg" alt="" />}
          front={t("about.features.2.title")}
          back={t("about.features.2.text")}
        />
        <FlipCard
          icon={<img src="/icons/hand.svg" alt="" />}
          front={t("about.features.3.title")}
          back={t("about.features.3.text")}
        />
      </div>

      <div className="about__stats" ref={statsRef}>
        <Stat
          target={14}
          label={t("about.stats.yearsOnMarket")}
          play={statsInView}
        />
        <Stat
          target={25}
          label={t("about.stats.europeanMarkets")}
          play={statsInView}
        />
        <Stat
          target={20}
          label={t("about.stats.operators")}
          play={statsInView}
        />
        <Stat
          target={3000}
          label={t("about.stats.clients")}
          play={statsInView}
        />
      </div>
    </section>
  );
}
