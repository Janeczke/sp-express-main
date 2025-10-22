import "../styles/Hero.scss";

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <video
      className="hero__bg"
      src="/animation/animacja.mp4"
      autoPlay
      muted
      loop
      playsInline
      />
      <div className="hero__content">
        <h1 className="hero__title"></h1>
        <p className="hero__subtitle"></p>
      </div>
    </section>
  );
}
