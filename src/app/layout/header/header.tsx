import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { NavLink, useNavigate } from 'react-router';
import { LANGUAGES, switchLanguage } from '@core/i18n/i18n';
import { NAV_ITEMS } from '../nav-items';
import './header.scoped.scss';

const isMobile = () => window.innerWidth <= 992;

export function Header() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const [isMobileView, setMobileView] = useState(isMobile);
  const [isMenuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onResize = () => {
      setMobileView(isMobile());
      if (!isMobile()) setMenuOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const goHome = () => void navigate('/');
  const goToContact = () => void navigate('/contact-us');

  const languageButtons = LANGUAGES.map(({ code, label }) => (
    <button key={code} onClick={() => switchLanguage(code)} className={i18n.language === code ? 'lang-btn active' : 'lang-btn'}>
      {label}
    </button>
  ));

  return (
    <header className="navbar">
      <div className="container-fluid">
        <div className="navbar-content">
          <div className="logo-container">
            <img src="assets/medGatelogo.PNG" alt="IA MEOGATE Logo" className="logo" onClick={goHome} />
          </div>

          {!isMobileView && (
            <>
              <nav className="desktop-nav">
                <ul className="nav-list">
                  {NAV_ITEMS.map((item) => (
                    <li className="nav-item" key={item.link}>
                      <NavLink to={item.link} end={item.link === '/'} className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                        {t(item.labelKey)}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="actions mx-4">
                <div className="language-switcher">{languageButtons}</div>
              </div>
              <button className="contact-btn" onClick={goToContact}>
                {t('HEADER.CONTACT')}
              </button>
            </>
          )}

          {isMobileView && (
            <div className="mobile-toggle">
              <div className="mobile-language-switcher">{languageButtons}</div>
              <button onClick={() => setMenuOpen((open) => !open)} className={isMenuOpen ? 'menu-toggle-btn menu-open' : 'menu-toggle-btn'}>
                <i className={isMenuOpen ? 'fas fa-times' : 'fas fa-bars'}></i>
              </button>
            </div>
          )}
        </div>

        {isMobileView && isMenuOpen && (
          <div className="mobile-nav">
            <ul className="mobile-nav-list">
              {NAV_ITEMS.map((item) => (
                <li className="mobile-nav-item" key={item.link}>
                  <NavLink
                    to={item.link}
                    end={item.link === '/'}
                    className={({ isActive }) => (isActive ? 'mobile-nav-link active' : 'mobile-nav-link')}
                    onClick={() => setMenuOpen(false)}
                  >
                    {t(item.labelKey)}
                  </NavLink>
                </li>
              ))}
              <li className="mobile-nav-item">
                <button className="mobile-contact-btn" onClick={goToContact}>
                  {t('HEADER.CONTACT')}
                </button>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}
