// src/components/Meteors.jsx
import React from 'react';
import '../styles/Meteors.scss';

const METEORS = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left: 10 + Math.random() * 80, // w % szerokości
  top: 5 + Math.random() * 40, // od 5 do 45 vh
  delay: Math.random() * 10, // opóźnienie startu
  duration: 4.5 + Math.random() * 4.5, // 4.5–9 s
}));

export default function Meteors() {
  return (
    <div className="meteors" aria-hidden="true">
      {METEORS.map((m) => (
        <span
          key={m.id}
          className="meteor"
          style={{
            '--meteor-left': `${m.left}%`,
            '--meteor-top': `${m.top}vh`,
            '--meteor-delay': `${m.delay}s`,
            '--meteor-duration': `${m.duration}s`,
          }}
        />
      ))}
    </div>
  );
}
