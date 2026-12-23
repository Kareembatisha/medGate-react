import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';
import './service-details-hero.scoped.scss';

interface ServiceDetailsHeroProps {
  title?: string;
  description?: string;
  imageUrl?: string;
}

export function ServiceDetailsHero({
  title = 'Service Title',
  description = 'Service description goes here.',
  imageUrl = 'assets/default-image.jpg',
}: ServiceDetailsHeroProps) {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <section className="service-hero">
      <div className="container">
        <div className="hero-content">
          <div className="text-content">
            <h1 className="heading">{t(title)}</h1>
            <p className="description">{t(description)}</p>
            <div className="actions" onClick={() => void navigate('/contact-us')}>
              <button className="cta-button">{t('GET_STARTED.BUTTON')}</button>
            </div>
          </div>
          <div className="image-content">
            <div className="image-container">
              <img src={imageUrl} alt={t('Service Image')} className="hero-image" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
