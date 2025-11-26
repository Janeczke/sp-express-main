// src/components/Sponsors.jsx
import '../styles/Sponsors.scss';
import LogoLoop from './LogoLoop';
import BlurText from './BlurText';
import { useTranslation } from 'react-i18next';

export default function Sponsors() {
  const { t, i18n } = useTranslation();

  const sponsors = [
    { src: '/sponsors/1.svg', alt: 'DPD', href: 'https://www.dpd.com/pl/pl' },
    { src: '/sponsors/2.svg', alt: 'DHL', href: 'https://www.dhl.com/pl-pl/home.html' },
    { src: '/sponsors/3.svg', alt: 'GLS', href: 'https://gls-group.com/PL/pl/home' },
    { src: '/sponsors/4.svg', alt: 'BRT', href: 'https://www.brt.it/en' },
    { src: '/sponsors/5.svg', alt: 'Sameday', href: 'https://sameday.ro' },
    { src: '/sponsors/6.svg', alt: 'InTime', href: 'https://www.intime.de/en' },
    { src: '/sponsors/7.svg', alt: 'Cargus', href: 'https://www.cargus.ro/pl' },
    { src: '/sponsors/8.svg', alt: 'Evri', href: 'https://www.evri.com' },
    { src: '/sponsors/9.svg', alt: 'Royal Mail', href: 'https://www.royalmail.com' },
    { src: '/sponsors/10.svg', alt: 'Asendia', href: 'https://www.asendia.com' },
    { src: '/sponsors/11.svg', alt: 'Magyar Posta', href: 'https://www.posta.hu' },
    { src: '/sponsors/12.svg', alt: 'Cyprus Post', href: 'https://www.cypruspost.post/en/home' },
    { src: '/sponsors/13.svg', alt: 'MaltaPost', href: 'https://www.maltapost.com' },
    { src: '/sponsors/14.svg', alt: 'Landmark Global', href: 'https://landmarkglobal.com/eu/pl' },
    { src: '/sponsors/15.svg', alt: 'Australia Post', href: 'https://auspost.com.au' },
    { src: '/sponsors/16.svg', alt: 'SPS', href: 'https://www.sps-sro.sk/en' },
  ];

  return (
    <section className="sponsors" id="sponsors">
      <div className="sponsors__inner">
        <div className="sponsors__heading"></div>

        <div className="sponsors__loop">
          <LogoLoop
            logos={sponsors}
            speed={100}
            direction="left"
            logoHeight={120}
            gap={48}
            pauseOnHover
            scaleOnHover
            ariaLabel={t('sponsors.aria')}
          />
          <div className="sponsors__edge sponsors__edge--left" />
          <div className="sponsors__edge sponsors__edge--right" />
        </div>
      </div>
    </section>
  );
}
