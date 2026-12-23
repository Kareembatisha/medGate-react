import { useTranslation } from 'react-i18next';
import { scrollAnimate } from '@shared/directives/scroll-animate';
import './about-info.scoped.scss';

export function AboutInfo() {
  const { t } = useTranslation();

  return (
    <section className="about-info-section">
      <div className="about-container">
        <div className="about-content">
          <div className="section-title" ref={scrollAnimate('animate__fadeInDown')}>
            <div className="subheading">{t('about.subheading')}</div>
          </div>
          <div className="content-wrapper">
            <h2 className="heading" ref={scrollAnimate('animate__fadeInLeft', '0.2s')}>
              {` ${t('about.headingPrefix')} `}
              <span className="medgate-text">{t('about.headingMedgate')}</span>
            </h2>
            <p className="description" ref={scrollAnimate('animate__fadeInRight', '0.4s')}>
              {t('about.description')}
            </p>
          </div>
        </div>
        <div className="about-image" ref={scrollAnimate('animate__zoomIn', '0.6s')}>
          <img src="/assets/about-img.png" alt="About" />
        </div>
      </div>
    </section>
  );
}
