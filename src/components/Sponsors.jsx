// src/components/Sponsors.jsx
import '../styles/Sponsors.scss';
import LogoLoop from './LogoLoop';
import BlurText from './BlurText';
import { useTranslation } from 'react-i18next';

export default function Sponsors() {
  const { t, i18n } = useTranslation();

  const sponsors = [
    { src: '/sponsors/1.png', alt: 'DPD', href: 'https://www.dpd.com/pl/pl' },
    { src: '/sponsors/2.png', alt: 'DHL', href: 'https://www.dhl.com/pl-pl/home.html' },
    { src: '/sponsors/3.png', alt: 'GLS', href: 'https://gls-group.com/PL/pl/home' },
    { src: '/sponsors/4.png', alt: 'BRT', href: 'https://www.brt.it/en' },
    { src: '/sponsors/5.png', alt: 'Sameday', href: 'https://sameday.ro' },
    { src: '/sponsors/6.png', alt: 'InTime', href: 'https://www.intime.de/en' },
    { src: '/sponsors/7.png', alt: 'Cargus', href: 'https://www.cargus.ro/pl' },
    { src: '/sponsors/8.png', alt: 'Evri', href: 'https://www.evri.com' },
    { src: '/sponsors/9.png', alt: 'Royal Mail', href: 'https://www.royalmail.com' },
    { src: '/sponsors/10.png', alt: 'Asendia', href: 'https://www.asendia.com' },
    { src: '/sponsors/11.png', alt: 'Magyar Posta', href: 'https://www.posta.hu' },
    { src: '/sponsors/12.png', alt: 'Cyprus Post', href: 'https://www.cypruspost.post/en/home' },
    { src: '/sponsors/13.png', alt: 'MaltaPost', href: 'https://www.maltapost.com' },
    { src: '/sponsors/14.png', alt: 'Landmark Global', href: 'https://landmarkglobal.com/eu/pl' },
    { src: '/sponsors/15.png', alt: 'Australia Post', href: 'https://auspost.com.au' },
    { src: '/sponsors/16.png', alt: 'SPS', href: 'https://www.sps-sro.sk/en' },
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
