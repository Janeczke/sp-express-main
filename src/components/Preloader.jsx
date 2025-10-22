import { useEffect, useState, useRef } from "react";
import "../styles/Preloader.scss";

export default function Preloader({
  logoSrc = "/navbar/SPX_RGBW.png",
  minTime = 1200,
  slideDuration = 700,
}) {
  const [phase, setPhase] = useState("show");
  const wrapRef = useRef(null);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("slide"), minTime);
    const t2 = setTimeout(() => setPhase("done"), minTime + slideDuration + 30);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [minTime, slideDuration]);

  if (phase === "done") return null;

  return (
    <div
      ref={wrapRef}
      className={`preloader ${phase === "slide" ? "preloader--slide" : ""}`}
      aria-hidden="true"
    >
      <div className="preloader__card">
        <img className="preloader__logo" src={logoSrc} alt="" />
      </div>
    </div>
  );
}
