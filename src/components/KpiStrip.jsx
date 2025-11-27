// src/components/KpiStrip.jsx
import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import '../styles/KpiStrip.scss';

const KPIS = [
  { label: 'Przesyłki rocznie', value: 1_000_000, suffix: '', hint: '1 mln+ przesyłek rocznie' },
  {
    label: 'SLA doręczeń',
    value: 99.3,
    suffix: '%',
    decimals: 1,
    hint: 'Stabilna jakość doręczeń',
  },
  { label: 'Operatorzy i przewoźnicy', value: 50, suffix: '+', hint: 'Sieć partnerów w Europie' },
  {
    label: 'Dostępność panelu',
    value: 24,
    suffix: '/7',
    hint: 'Panel dostępny zawsze, gdy go potrzebujesz',
  },
];

const itemVariants = {
  hidden: { opacity: 0, y: 18, scale: 0.96 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: 0.15 + i * 0.08,
      duration: 0.55,
      ease: 'easeOut',
    },
  }),
};

export default function KpiStrip() {
  const ref = useRef(null);
  const [startCount, setStartCount] = useState(false);
  const [glowActive, setGlowActive] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setStartCount(true);
          setGlowActive(true);

          // po chwili wygaszamy mocniejsze "pulsowanie"
          setTimeout(() => setGlowActive(false), 2600);
        }
      },
      { threshold: 0.4 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="kpi-strip" ref={ref} aria-label="Kluczowe liczby SPX Logistics">
      <div className="kpi-strip__inner">
        {KPIS.map((kpi, index) => (
          <motion.div
            key={kpi.label}
            className="kpi-strip__item"
            custom={index}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            variants={itemVariants}
          >
            <div className={`kpi-strip__value ${glowActive ? 'kpi-strip__value--active' : ''}`}>
              {startCount ? (
                <CountUp
                  end={kpi.value}
                  duration={5}
                  decimals={kpi.decimals || 0}
                  separator=" "
                  suffix={kpi.suffix || ''}
                />
              ) : (
                '0'
              )}
            </div>

            <div className="kpi-strip__label">{kpi.label}</div>

            {kpi.hint && <div className="kpi-strip__hint">{kpi.hint}</div>}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
