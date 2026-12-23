import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';
import './get-started.scoped.scss';

export function GetStarted() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <div className="get-started-container">
      <div className="content-wrapper">
        <div className="content">
          <h1 className="heading">{t('GET_STARTED.TITLE')}</h1>
          <p className="text">{t('GET_STARTED.DESCRIPTION')}</p>
        </div>
        <button className="register-btn" onClick={() => void navigate('/contact-us')}>
          <span>{t('GET_STARTED.BUTTON')}</span>
        </button>
      </div>
    </div>
  );
}
