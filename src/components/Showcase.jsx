// src/components/Showcase.jsx
import '../styles/Showcase.scss';

export default function Showcase() {
  return (
    <section className="showcase" id="showcase">
      <div className="showcase__grid">
        {/* LEWE – zawsze VIDEO */}
        <div className="showcase__item">
          <video
            className="showcase__video"
            src="/animation/animacja.mp4"
            autoPlay
            muted
            loop
            playsInline
            poster="/animation/pic.png"
          />
        </div>

        {/* PRAWE – desktop: VIDEO, mobile: ZDJĘCIE */}
        <div className="showcase__item showcase__item--secondary">
          <video
            className="showcase__video showcase__video--secondary"
            src="/animation/animacja.mp4"
            autoPlay
            muted
            loop
            playsInline
            poster="/animation/pic.png"
          />
        </div>
      </div>
    </section>
  );
}
