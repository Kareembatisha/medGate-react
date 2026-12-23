import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';
import { SERVICE_CARDS } from '@modules/services/data/services.data';
import { scrollAnimate } from '@shared/directives/scroll-animate';
import './services-section.scoped.scss';

interface ServicesSectionProps {
  showViewButton?: boolean;
  showOnlyThree?: boolean;
}

export function ServicesSection({ showViewButton = true, showOnlyThree = false }: ServicesSectionProps) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const services = showOnlyThree ? SERVICE_CARDS.slice(0, 3) : SERVICE_CARDS;
  const goToServices = () => void navigate('/services');

  return (
    <section className="services-section" dir="ltr">
      <div className="container">
        <div className="header">
          <h2>
            {t('SERVICES.OUR')}{' '}
            <span style={{ color: '#00407E' }}>{t('SERVICES.SERVICES')}</span>
          </h2>
          <p ref={scrollAnimate('animate__fadeInUp', '0.2s')}>{t('SERVICES.COMPREHENSIVE_SOLUTIONS')}</p>
        </div>

        <div className="services-grid">
          {services.map((service, i) => (
            <div className="service-card" key={service.id} ref={scrollAnimate('animate__fadeInUp', `${i * 0.15 + 0.3}s`)}>
              <div className="card-inner">
                <div className="card-front">
                  <div className="card-content">
                    <div className="icon-container">
                      <img src={service.icon} alt="icon" width="40" height="40" loading="lazy" />
                    </div>
                    <h3>{t(service.title)}</h3>
                  </div>
                </div>
                <div className="card-back" onClick={() => void navigate(`/services/${service.id}`)}>
                  <div className="geometric-shapes"></div>
                  <div className="card-content">
                    <p className="flip-description">{t(service.flipDescription)}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {showViewButton && (
          <div className="view-services-btn" ref={scrollAnimate('animate__fadeInUp', '0.8s')}>
            {showOnlyThree ? (
              <button className="three-btn" onClick={goToServices}>
                {t('BACK_TO_SERVICES')}{' '}
                <span className="arrow-icon"></span>
              </button>
            ) : (
              <button className="btn-primary" onClick={goToServices}>
                {t('SERVICES.VIEW_SERVICES')}{' '}
                <span className="arrow-icon"></span>
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
