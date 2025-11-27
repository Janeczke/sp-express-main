import { useEffect, useRef } from 'react';
import Lenis from '@studio-freight/lenis';

import './styles/globals.scss';

import Preloader from './components/Preloader';
import Hero from './components/Hero';
// import About from './components/About';
import Sponsors from './components/Sponsors';
import Footer from './components/Footer';
import PillNav from './components/PillNav';
// import ScrollStack from './components/ScrollStack';
import BackToTop from './components/BackToTop';
import Why from './components/Why';
import Contact from './components/Contact';
import LanguagePrompt from './components/LanguagePrompt';
// import ExtraServices from './components/ExtraServices';
// import TruckField from "./components/TruckField";
import Showcase from './components/Showcase';
import AboutSection from './components/AboutSection';
import ServicesOverview from './components/ServicesOverview';
import FaqSection from './components/FaqSection';
import ClientPanel from './components/ClientPanel';
import KpiStrip from './components/KpiStrip';
import CoreServices from './components/CoreServices';

function App() {
  const lenisRef = useRef(null);

  useEffect(() => {
    const preferReduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (preferReduce) return;

    const lenis = new Lenis({
      duration: 1,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
      smoothTouch: false,
      touchMultiplier: 1.2,
    });

    lenisRef.current = lenis;
    window.lenis = lenis;

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      window.lenis = undefined;
    };
  }, []);

  return (
    <>
      <Preloader minTime={800} />
      {/* <TruckField /> */}
      <PillNav />
      <LanguagePrompt />
      <Hero />
      <Showcase />
      <CoreServices />
      <AboutSection />
      <Sponsors />
      {/* <About /> */}
      {/* <ExtraServices /> */}
      <Why />
      <KpiStrip />
      <ClientPanel />
      <FaqSection />
      {/* <ScrollStack /> */}
      <Contact />
      <Footer />
      <BackToTop />
    </>
  );
}

export default App;
