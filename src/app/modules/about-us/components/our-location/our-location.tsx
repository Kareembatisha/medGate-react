import { useTranslation } from 'react-i18next';
import './our-location.scoped.scss';

const MAP_SRC =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3621.625887925635!2d46.67529601500297!3d24.713551384121105!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e2f035b4c24c9ff%3A0x8f6a09f5e1ef7f41!2sAl%20Olaya%2C%20Riyadh%2C%20Saudi%20Arabia!5e0!3m2!1sen!2ssa!4v1694500000000';

export function OurLocation() {
  const { t } = useTranslation();

  return (
    <div className="container my-5 section-container">
      <div className="text-center mb-5 head-section">
        <h2 className="fw-bold" style={{ color: '#00407e' }}>
          <span style={{ color: '#3da53d' }}>{t('LOCATIONS.TITLE_OUR')}</span>
          {` ${t('LOCATIONS.TITLE_LOCATIONS')} `}
        </h2>
        <p className="text-muted mb-0">{t('LOCATIONS.SUBTITLE')}</p>
      </div>

      <div className="row align-items-center flex-column-reverse flex-lg-row">
        <div className="col-12 col-lg-6">
          <div className="row g-4 location-cards">
            <div className="col-12 location-card">
              <div className="d-flex align-items-start location-item p-3 bg-white rounded shadow-sm">
                <div className="location-image me-3 flex-shrink-0">
                  <img src="/assets/ksa-location.png" alt={t('LOCATIONS.KSA.IMAGE_ALT')} className="rounded" width="80" height="80" style={{ objectFit: 'cover' }} />
                </div>
                <div className="location-content">
                  <h6 className="mb-1 fw-bold location-title">{t('LOCATIONS.KSA.TITLE')}</h6>
                  <p className="mb-2 small location-address">{t('LOCATIONS.KSA.ADDRESS')}</p>
                  <a href="https://maps.google.com?q=Saudi+Arabia" target="_blank" className="text-decoration-none location-link d-inline-flex align-items-center">
                    {t('LOCATIONS.VIEW_MAP')}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-lg-6 mb-4 mb-lg-0">
          <div className="ratio ratio-16x9 shadow-sm rounded overflow-hidden">
            <iframe src={MAP_SRC} width="100%" height="400" style={{ border: 0 }} allowFullScreen loading="lazy"></iframe>
          </div>
        </div>
      </div>
    </div>
  );
}
