import { useEffect, useRef, useMemo } from "react";
import "../styles/Why.scss";
import { useTranslation, Trans } from "react-i18next";

export default function Why() {
  const { t } = useTranslation();
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => el.classList.toggle("is-visible", entry.isIntersecting),
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const stepsRaw = t("why.steps", { returnObjects: true });
  const steps = Array.isArray(stepsRaw) ? stepsRaw : [];

  const icons = useMemo(
    () => ["/icons/full.svg", "/icons/delivery.svg", "/icons/consumer.svg", "/icons/eco.svg"],
    []
  );

  return (
    <section className="why why--horizontal" id="spx" ref={sectionRef}>
      <div className="why__container">
        <div className="why__header why__header--right">
          <h1 className="why__title">{t("why.title")}</h1>
          <p className="why__lead">
            <Trans i18nKey="why.lead" />
          </p>
        </div>

        <ol className="why__steps" role="list">
          {steps.map((s, i) => (
            <li className="why__step" key={`${s.title}-${i}`}>
              {icons[i] ? (
                <div className="why__icon" aria-hidden="true">
                  <img src={icons[i]} alt="" />
                </div>
              ) : (
                <div className="why__dot" aria-hidden="true">{i + 1}</div>
              )}
              <h3 className="why__step-title">{s.title}</h3>
              <p className="why__step-text">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
