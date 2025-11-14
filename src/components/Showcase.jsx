import '../styles/Showcase.scss';

export default function Showcase() {
  return (
    <section className="showcase" id="showcase">
      <div className="showcase__grid">
        <div className="showcase__item">
          <video
            src="/animation/animacja.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="showcase__video"
          />
        </div>
        <div className="showcase__item">
          <video
            src="/animation/animacja.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="showcase__video"
          />
        </div>
      </div>
    </section>
  );
}
