import { useEffect, useRef, useState } from "react";
import "../styles/ScrollStack.scss";
import { useTranslation } from "react-i18next";

export default function ScrollStack() {
  const { t } = useTranslation();

  const [index, setIndex] = useState(0);
  const [cols, setCols] = useState(3);
  const trackRef = useRef(null);
  const viewportRef = useRef(null);
  const carouselRef = useRef(null);

  const CARDS = t("scrollstack.cards", { returnObjects: true }) || [];

  useEffect(() => {
    const decide = () => {
      const w = window.innerWidth;
      if (w <= 600) setCols(1);
      else if (w <= 1000) setCols(2);
      else setCols(3);
    };
    decide();
    window.addEventListener("resize", decide);
    return () => window.removeEventListener("resize", decide);
  }, []);
  const maxIndex = Math.max(0, CARDS.length - cols);

  const goNext = () => setIndex((i) => (i >= maxIndex ? 0 : i + 1));
  const goPrev = () => setIndex((i) => (i <= 0 ? maxIndex : i - 1));

  useEffect(() => {
    const el = viewportRef.current;
    const wrap = carouselRef.current;
    if (!el || !wrap) return;

    const GAP = 20;
    const vw = el.clientWidth;
    const slideW = (vw - GAP * (cols - 1)) / cols;

    wrap.style.setProperty("--gap", `${GAP}px`);
    wrap.style.setProperty("--slide-w", `${Math.max(0, slideW)}px`);

    if (trackRef.current) {
      trackRef.current.style.transform = `translateX(calc(-1 * ${index} * (var(--slide-w) + var(--gap))))`;
    }
  }, [cols, index]);

  useEffect(() => {
    const el = trackRef.current;
    const wrap = carouselRef.current;
    if (!el || !wrap) return;

    let startX = 0,
      dx = 0,
      dragging = false;

    const onStart = (x) => {
      dragging = true;
      startX = x;
      dx = 0;
      el.style.transition = "none";
    };
    const onMove = (x) => {
      if (!dragging) return;
      dx = x - startX;
      el.style.transform = `translateX(calc(-1 * ${index} * (var(--slide-w) + var(--gap)) + ${dx}px))`;
    };
    const onEnd = () => {
      if (!dragging) return;
      dragging = false;
      el.style.transition = "";
      const sw =
        parseFloat(getComputedStyle(wrap).getPropertyValue("--slide-w")) || 0;
      const threshold = sw * 0.3;
      if (dx < -threshold) goNext();
      else if (dx > threshold) goPrev();
      else el.style.transform = `translateX(calc(-1 * ${index} * (var(--slide-w) + var(--gap))))`;
    };

    const ts = (e) => onStart(e.touches[0].clientX);
    const tm = (e) => onMove(e.touches[0].clientX);
    const te = () => onEnd();

    const md = (e) => onStart(e.clientX);
    const mm = (e) => onMove(e.clientX);
    const mu = () => onEnd();
    const ml = () => onEnd();

    el.addEventListener("touchstart", ts, { passive: true });
    el.addEventListener("touchmove", tm, { passive: true });
    el.addEventListener("touchend", te);
    el.addEventListener("mousedown", md);
    window.addEventListener("mousemove", mm);
    window.addEventListener("mouseup", mu);
    el.addEventListener("mouseleave", ml);

    return () => {
      el.removeEventListener("touchstart", ts);
      el.removeEventListener("touchmove", tm);
      el.removeEventListener("touchend", te);
      el.removeEventListener("mousedown", md);
      window.removeEventListener("mousemove", mm);
      window.removeEventListener("mouseup", mu);
      el.removeEventListener("mouseleave", ml);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  useEffect(() => {
    if (trackRef.current) {
      trackRef.current.style.transform = `translateX(calc(-1 * ${index} * (var(--slide-w) + var(--gap))))`;
    }
  }, [index]);

  const dots = Array.from({ length: maxIndex + 1 }, (_, i) => i);

  return (
    <section className="scrollstack" id="services">
      <div className="scrollstack__container">
        <header className="scrollstack__header">
          <h1>{t("scrollstack.title")}</h1>
          <p>{t("scrollstack.lead")}</p>
        </header>

        <div className="scrollstack__carousel" ref={carouselRef} style={{ "--cols": cols }}>
          <button
            className="scrollstack__nav scrollstack__nav--prev"
            onClick={goPrev}
            aria-label={t("scrollstack.prev")}
          >
            ‹
          </button>

          <div className="scrollstack__viewport" ref={viewportRef} aria-live="polite">
            <div className="scrollstack__track" ref={trackRef}>
              {CARDS.map((c, i) => (
                <article
                  className="stackcard"
                  key={`${c.title}-${i}`}
                  aria-hidden={!(i >= index && i < index + cols)}
                >
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </article>
              ))}
            </div>
          </div>

          <button
            className="scrollstack__nav scrollstack__nav--next"
            onClick={goNext}
            aria-label={t("scrollstack.next")}
          >
            ›
          </button>
        </div>

        <div className="scrollstack__dots" role="tablist" aria-label={t("scrollstack.dotsAria")}>
          {dots.map((i) => (
            <button
              key={i}
              className={`scrollstack__dot ${i === index ? "is-active" : ""}`}
              onClick={() => setIndex(i)}
              role="tab"
              aria-selected={i === index}
              tabIndex={i === index ? 0 : -1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
