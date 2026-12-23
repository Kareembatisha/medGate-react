import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';
import './service-description.scoped.scss';

export function ServiceDescription({ subTitle, description }: { subTitle?: string; description?: string }) {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <section className="service-description">
      <div className="container">
        <div className="content-wrapper">
          <h2 className="title">{t('SERVICES.SERVICE_DETAILS')}</h2>
          {subTitle && <h5 className="sub-title">{t(subTitle)}</h5>}
          {description && <p className="description">{t(description)}</p>}
          <button className="cta-button" onClick={() => void navigate('/contact-us')}>
            {t('SERVICES.CTA_TEXT')}
          </button>
        </div>
      </div>
    </section>
  );
}
