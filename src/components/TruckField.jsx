import { useEffect, useRef, useState } from "react";
import "../styles/TruckField.scss";

// Prosty ciągnik + naczepa w stylu SPX
function TruckIcon({ scale = 1, rotation = 0, dimmed = false }) {
  const baseColor = dimmed ? "rgba(255,255,255,0.4)" : "#ffffff";
  const accent = dimmed ? "rgba(0,124,0,0.4)" : "#007c00";

  return (
    <div
      className="truckIcon"
      style={{
         transform: `scale(${scale}) rotate(${rotation}deg) scaleX(-1)`,
      }}
    >
      <svg
        width="140"
        height="40"
        viewBox="0 0 140 40"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* naczepa */}
        <rect
          x="30"
          y="8"
          rx="4"
          ry="4"
          width="100"
          height="20"
          fill={baseColor}
          stroke={accent}
          strokeWidth="2"
        />
        {/* logo pasek */}
        <rect x="38" y="14" width="40" height="4" fill={accent} rx="2" />

        {/* kabina */}
        <rect
          x="5"
          y="12"
          width="28"
          height="16"
          rx="3"
          ry="3"
          fill={baseColor}
          stroke={accent}
          strokeWidth="2"
        />

        {/* szyba */}
        <rect x="9" y="14" width="10" height="6" rx="1" fill="#0a0a0a" />

        {/* koła */}
        <circle cx="25" cy="30" r="4" fill="#0a0a0a" />
        <circle cx="45" cy="30" r="4" fill="#0a0a0a" />
        <circle cx="70" cy="30" r="4" fill="#0a0a0a" />
        <circle cx="95" cy="30" r="4" fill="#0a0a0a" />
        <circle cx="115" cy="30" r="4" fill="#0a0a0a" />

        {/* LED zielony z przodu */}
        <circle cx="10" cy="26" r="2" fill={accent} />
      </svg>
    </div>
  );
}

// helper do rng
function rand(min, max) {
  return Math.random() * (max - min) + min;
}

// pojedyncza ciężarówka w tle
function TruckSprite({ w, h }) {
  // w, h = rozmiar viewportu podany przez rodzica

  const [state, setState] = useState(() => {
    // losujemy start
    const startX = rand(0, w);
    const startY = rand(0, h);

    // losujemy kierunek (w stopniach)
    const direction = rand(0, 360);

    // prędkość (px / sek)
    const speed = rand(60, 120); // wolniutko
    // rozmiar tira
    const scale = rand(0.6, 1.1);
    // lekko przygaszony czy nie
    const dimmed = Math.random() < 0.5;

    return {
      x: startX,
      y: startY,
      angle: direction,
      speed,
      scale,
      dimmed,
    };
  });

  const refReq = useRef(null);

  useEffect(() => {
    let prevTs = null;

    function step(ts) {
      if (prevTs == null) prevTs = ts;
      const dt = (ts - prevTs) / 1000; // sekundy od ostatniej klatki
      prevTs = ts;

      setState((s) => {
        // ruch po wektorze
        const rad = (s.angle * Math.PI) / 180;
        let nx = s.x + Math.cos(rad) * s.speed * dt;
        let ny = s.y + Math.sin(rad) * s.speed * dt;

        // jeśli wyszliśmy poza ekran -> respawn gdzieś indziej i nowy kierunek
        const margin = 100; // pozwól wyjechać trochę za ekran zanim zrespawnujemy
        const out =
          nx < -margin ||
          nx > w + margin ||
          ny < -margin ||
          ny > h + margin;

        if (out) {
          const startX = rand(0, w);
          const startY = rand(0, h);
          const direction = rand(0, 360);
          const speed = rand(10, 30);
          const scale = rand(0.6, 1.1);
          const dimmed = Math.random() < 0.5;

          return {
            x: startX,
            y: startY,
            angle: direction,
            speed,
            scale,
            dimmed,
          };
        }

        return { ...s, x: nx, y: ny };
      });

      refReq.current = requestAnimationFrame(step);
    }

    refReq.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(refReq.current);
  }, [w, h]);

  // style pozycji absolutnej i obrotu
  const style = {
    position: "absolute",
    left: state.x,
    top: state.y,
    transform: `translate(-50%, -50%) rotate(${state.angle}deg)`,
    willChange: "transform",
  };

  return (
    <div className="truckSprite" style={style}>
      <TruckIcon
        scale={state.scale}
        rotation={0} // rotation już robimy wyżej na kontenerze
        dimmed={state.dimmed}
      />
      {/* lekka poświata/ślad pod autem */}
      <div
        className="truckSprite__glow"
        style={{
          boxShadow: `0 0 30px 10px rgba(0,124,0,${
            state.dimmed ? 0.15 : 0.3
          })`,
        }}
      />
    </div>
  );
}

export default function TruckField() {
  const [viewport, setViewport] = useState(null); // było {w:0,h:0}

  useEffect(() => {
    const update = () => {
      setViewport({
        w: window.innerWidth,
        h: window.innerHeight,
      });
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const TRUCK_COUNT = 2;

  if (!viewport) return null; // 👈 dopiero renderujemy po złapaniu rozmiaru okna

  return (
    <div className="truckField">
      {Array.from({ length: TRUCK_COUNT }).map((_, i) => (
        <TruckSprite key={i} w={viewport.w} h={viewport.h} />
      ))}
    </div>
  );
}

