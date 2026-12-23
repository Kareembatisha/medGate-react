import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import Swal from 'sweetalert2';
import { NAV_ITEMS } from '../nav-items';
import './footer.scoped.scss';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SOCIAL = ['facebook', 'instagram', 'twitter', 'linkedin'];

export function Footer() {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');

  const subscribe = () => {
    const valid = EMAIL_RE.test(email.toLowerCase());
    void Swal.fire({
      icon: valid ? 'success' : 'error',
      title: t(valid ? 'FOOTER.SUBSCRIBE.SUCCESS_TITLE' : 'FOOTER.SUBSCRIBE.ERROR_TITLE'),
      text: t(valid ? 'FOOTER.SUBSCRIBE.SUCCESS_MSG' : 'FOOTER.SUBSCRIBE.ERROR_MSG'),
      toast: true,
      position: 'top-end',
      showConfirmButton: false,
      timer: 3000,
      timerProgressBar: true,
    });
    if (valid) setEmail('');
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-left">
            <div className="logo">
              <img src="assets/medGatelogo.PNG" alt="MedGate Logo" className="logo-img" />
            </div>
            <div className="contact-info">
              <h4>{t('FOOTER.ADDRESS')}</h4>
              <p className="mb-2">{t('FOOTER.ADDRESS_DETAILS')}</p>
              <p>{t('FOOTER.PHONE')}</p>
              <p>{t('FOOTER.EMAIL')}</p>
            </div>
          </div>

          <div className="footer-center">
            <div className="links-column">
              <h4>{t('FOOTER.HOME.TITLE')}</h4>
              <ul>
                {NAV_ITEMS.map((item) => (
                  <li key={item.link}>
                    <Link to={item.link}>{t(item.labelKey)}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="footer-right">
            <div className="subscription">
              <h4>{t('FOOTER.SUBSCRIBE.TITLE')}</h4>
              <div className="subscription-form">
                <input
                  type="email"
                  placeholder={t('FOOTER.SUBSCRIBE.PLACEHOLDER')}
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="email-input"
                />
                <button type="button" className="btn custom-subscribe-btn" onClick={subscribe}>
                  {t('FOOTER.SUBSCRIBE.BUTTON')}
                </button>
              </div>
              <p className="subscription-note">{t('FOOTER.SUBSCRIBE.NOTE')}</p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="divider"></div>
          <div className="bottom-content">
            <div className="copyright">
              <span>{t('FOOTER.COPYRIGHT')}</span>
              <div className="legal-links">
                <a href="#">{t('FOOTER.LEGAL.PRIVACY')}</a>
                <a href="#">{t('FOOTER.LEGAL.TERMS')}</a>
                <a href="#">{t('FOOTER.LEGAL.COOKIES')}</a>
              </div>
            </div>
            <div className="social-icons">
              {SOCIAL.map((name) => (
                <a href="#" className={`social-icon ${name}`} key={name}>
                  <i className={name === 'facebook' ? 'fab fa-facebook-f' : `fab fa-${name}`}></i>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
