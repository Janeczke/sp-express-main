// src/components/Particles.jsx
import React from 'react';
import '../styles/Particles.scss';

const PARTICLES = Array.from({ length: 400 }, (_, i) => ({
  id: i,
  left: Math.random() * 100, // pozycja w % szerokości
  top: Math.random() * 60, // górna część hero
  size: 1.2 + Math.random() * 1.8, // bardzo małe punkciki
  delay: Math.random() * 10,
  duration: 10 + Math.random() * 12, // wolne, 10–22s
}));

export default function Particles() {
  return (
    <div className="particles" aria-hidden="true">
      {PARTICLES.map((p) => (
        <span
          key={p.id}
          className="particle"
          style={{
            '--particle-left': `${p.left}%`,
            '--particle-top': `${p.top}vh`,
            '--particle-size': `${p.size}px`,
            '--particle-delay': `${p.delay}s`,
            '--particle-duration': `${p.duration}s`,
          }}
        />
      ))}
    </div>
  );
}
