import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';
import { scrollAnimate } from '@shared/directives/scroll-animate';
import './service-hero.scoped.scss';

export function ServiceHero() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <section className="hero-section">
      <div className="container">
        <div className="content-wrapper">
          <div className="text-content">
            <div className="content">
              <h1 className="heading" ref={scrollAnimate('animate__fadeInUp')}>
                {t('SERVICE_HERO.HEADING')}
              </h1>
              <p className="subtitle" ref={scrollAnimate('animate__fadeInUp', '0.2s')}>
                {t('SERVICE_HERO.SUBTITLE')}
              </p>
              <p className="description" ref={scrollAnimate('animate__fadeInUp', '0.4s')}>
                {t('SERVICE_HERO.DESCRIPTION')}
              </p>
              <div className="actions" ref={scrollAnimate('animate__fadeInUp', '0.6s')}>
                <button className="cta-button" onClick={() => void navigate('/contact-us')}>
                  {t('SERVICE_HERO.START_NOW')}
                </button>
              </div>
            </div>
          </div>
          <div className="image-content" ref={scrollAnimate('animate__fadeInRight', '0.3s')}>
            <div className="image-placeholder">
              <div className="placeholder-image">
                <img src="assets/service-hero.png" alt={t('SERVICE_HERO.IMAGE_ALT')} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
