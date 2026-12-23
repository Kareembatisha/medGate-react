import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';
import { scrollAnimate } from '@shared/directives/scroll-animate';
import './discover-medgate.scoped.scss';

export function DiscoverMedgate() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <div className="discover-medgate-container">
      <div className="content-container">
        <div className="content-section">
          <div className="section-title">
            <h1 ref={scrollAnimate('animate__fadeInUp', '0s')}>
              {t('DISCOVER_MEDGATE.TITLE_PART1')}{' '}
              <span className="brand">MedGate</span>
            </h1>
            <p ref={scrollAnimate('animate__fadeInUp', '0.2s')}>{t('DISCOVER_MEDGATE.DESCRIPTION')}</p>
          </div>
          <button className="register-btn" onClick={() => void navigate('/contact-us')}>
            {t('DISCOVER_MEDGATE.REGISTER_BTN')}
          </button>
        </div>

        <div className="video-section" ref={scrollAnimate('animate__fadeInRight', '0.3s')}>
          <div className="video-section" ref={scrollAnimate('animate__fadeInRight', '0.3s')}>
            <div className="video-placeholder">
              <img
                src="assets/discover-medGate.png"
                alt="Discover MedGate"
                style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '12px' }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
