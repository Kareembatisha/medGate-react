import type { MouseEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';
import { scrollAnimate } from '@shared/directives/scroll-animate';
import './hero-section.scoped.scss';

const pulse = (event: MouseEvent<HTMLElement>) => {
  const element = event.currentTarget;
  element.classList.add('animate__animated', 'animate__pulse');
  element.addEventListener('animationend', () => element.classList.remove('animate__animated', 'animate__pulse'), { once: true });
};

const resetPulse = (event: MouseEvent<HTMLElement>) => event.currentTarget.classList.remove('animate__animated', 'animate__pulse');

export function HeroSection() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <section className="hero-section">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6 col-md-12">
            <div className="section-title">
              <div className="content">
                <h1 className="heading" ref={scrollAnimate('animate__fadeInUp', '0s')}>
                  <span className="brand">MedGate</span>{' '}
                  {t('HERO.HEADING_PART2')}
                </h1>
                <p className="text" ref={scrollAnimate('animate__fadeInUp', '0.2s')}>
                  {t('HERO.TEXT')}
                </p>
                <div className="actions" ref={scrollAnimate('animate__fadeInUp', '0.4s')}>
                  <button className="custom-button" onMouseEnter={pulse} onMouseLeave={resetPulse} onClick={() => void navigate('/contact-us')}>
                    {t('HERO.BUTTON')}
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-6 col-md-12">
            <img src="assets/hero-img.png" alt={t('HERO.IMAGE_ALT')} ref={scrollAnimate('animate__fadeInRight', '0.3s')} />
          </div>
        </div>
      </div>
    </section>
  );
}
