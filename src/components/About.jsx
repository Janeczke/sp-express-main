import { useEffect, useRef, useState } from 'react';
import '../styles/About.scss';
import { useTranslation, Trans } from 'react-i18next';

function useInViewOnce(options) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        obs.disconnect();
      }
    }, options);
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
    <div className="about-stat">
      <div className="about-stat__number">{count}</div>
      <div className="about-stat__label">{label}</div>
    </div>
  );
}

/* === jedna karta z mini sliderem === */
function AboutCard({ images, icon, title, text }) {
  const [active, setActive] = useState(0);

  // auto zmiana obrazka
  useEffect(() => {
    if (!images || images.length <= 1) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % images.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [images]);

  return (
    <article className="about-card">
      <div className="about-card__thumb">
        {(images && images.length ? images : ['/icons/empty.jpg']).map((src, i) => (
          <img key={src + i} src={src} alt="" className={i === active ? 'is-active' : ''} />
        ))}

        <span
          className="about-card__badge"
          data-icon={icon} // tu przekażemy ŚCIEŻKĘ do svg w atrybucie
        />

        {images && images.length > 1 && (
          <div className="about-card__dots">
            {images.map((_, i) => (
              <span key={i} className={i === active ? 'is-active' : ''} />
            ))}
          </div>
        )}
      </div>

      <div className="about-card__content">
        <h3>{title}</h3>
        <p>{text}</p>
        {/* jak chcesz przycisk: */}
        {/* <button className="about-card__more" type="button">więcej</button> */}
      </div>
    </article>
  );
}

export default function About() {
  const { t } = useTranslation();

  const [statsRef, statsInView] = useInViewOnce({
    threshold: 0.2,
    rootMargin: '0px 0px -10% 0px',
  });
  const [aboutRef, aboutInView] = useInViewOnce({ threshold: 0.2 });

  return (
    <section className="about" id="about">
      {/* góra: tekst */}
      <div className={`about__container ${aboutInView ? 'is-visible' : ''}`} ref={aboutRef}>
        <div className="about__col about__col--left">
          <div className="section-heading--left">
            <span className="section-heading__bar" />
            <h1>{t('about.title')}</h1>
          </div>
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

      {/* 4 karty – każda ze swoimi zdjęciami */}
      <div className={`about-cards ${aboutInView ? 'is-visible' : ''}`}>
        <AboutCard
          images={['/icons/2.jpg', '/icons/1.1.jpg', '/icons/3.jpg']} // tu TWOJE foty
          icon="/icons/chart.svg"
          title={t('Zrównoważony rozwój') || 'Zrównoważony rozwój'}
          text={
            t('about.features.0.text') ||
            'Usługa nastawiona na skalowalny i odpowiedzialny rozwój firmy.'
          }
        />

        <AboutCard
          images={['/icons/1.jpg', '/icons/2.jpg', '/icons/4.jpg']}
          icon="/icons/lightbulb.svg"
          title={t('Innowacyjność') || 'Innowacyjność'}
          text={
            t('about.features.1.text') || 'Wdrażamy nowoczesne rozwiązania w logistyce e-commerce.'
          }
        />

        <AboutCard
          images={['/icons/3.jpg', '/icons/4.jpg', '/icons/1.jpg']}
          icon="/icons/handshake.svg"
          title={t('Partnerstwo') || 'Partnerstwo'}
          text={t('about.features.2.text') || 'Pracujemy jak partner, a nie tylko dostawca usługi.'}
        />

        <AboutCard
          images={['/icons/4.jpg', '/icons/3.jpg', '/icons/2.jpg']}
          icon="/icons/badge.svg"
          title={t('Odpowiedzialność') || 'Odpowiedzialność'}
          text={
            t('about.features.3.text') || 'Transparentny proces logistyczny i dbałość o środowisko.'
          }
        />
      </div>

      {/* liczniki */}
      <div className={`about-metrics ${statsInView ? 'is-visible' : ''}`} ref={statsRef}>
        <Stat target={14} label={t('about.stats.yearsOnMarket')} play={statsInView} />
        <Stat target={25} label={t('about.stats.europeanMarkets')} play={statsInView} />
        <Stat target={20} label={t('about.stats.operators')} play={statsInView} />
        <Stat target={3000} label={t('about.stats.clients')} play={statsInView} />
      </div>
    </section>
  );
}
