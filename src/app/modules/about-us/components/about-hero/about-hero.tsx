import { useTranslation } from 'react-i18next';
import { scrollAnimate } from '@shared/directives/scroll-animate';
import './about-hero.scoped.scss';

export function AboutHero() {
  const { t } = useTranslation();

  return (
    <section className="about-hero">
      <div className="hero-content">
        <h1 className="hero-title" ref={scrollAnimate('animate__fadeInDown', '0.2s')}>
          {` ${t('aboutHero.empowering')} `}
          <span className="highlight">{t('aboutHero.medical')}</span>
          {` ${t('aboutHero.innovation')} `}
        </h1>
        <p className="hero-subtitle" ref={scrollAnimate('animate__fadeInUp', '0.4s')}>
          {t('aboutHero.subtitle')}
        </p>
      </div>
    </section>
  );
}
