import { useEffect, useRef } from "react";
import "../styles/BlurText.scss";

export default function BlurText({ text, className = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        el.classList.toggle("is-visible", entry.isIntersecting);
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <h2 ref={ref} className={`blurtext ${className}`} aria-label={text}>
      {text.split("").map((ch, i) => (
        <span
          key={i}
          className={`blurtext__char${ch === " " ? " is-space" : ""}`}
          style={{ "--i": i }}
          aria-hidden="true"
        >
          {ch === " " ? "\u00A0" : ch}
        </span>
      ))}
    </h2>
  );
}
