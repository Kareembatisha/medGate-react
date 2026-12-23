import { useTranslation } from 'react-i18next';
import { scrollAnimate } from '@shared/directives/scroll-animate';
import './why-medgate.scoped.scss';

const CARDS = [1, 2, 3, 4].map((n) => ({
  title: `WHY_MEDGATE.CARD_${n}_TITLE`,
  description: `WHY_MEDGATE.CARD_${n}_DESC`,
  image: `assets/why-section-${5 - n}.svg`,
}));

export function WhyMedgate() {
  const { t } = useTranslation();

  return (
    <section className="why-medgate-section">
      <div className="container">
        <div className="header-section" ref={scrollAnimate('animate__fadeInUp')}>
          <h2 className="section-title" ref={scrollAnimate('animate__fadeInUp', '0.1s')}>
            <span className="text-main">{t('WHY_MEDGATE.WHY')}</span>
            <span className="text-second">{t('WHY_MEDGATE.MEDGATE')}</span>
          </h2>
          <div className="title-underline" ref={scrollAnimate('animate__fadeIn', '0.3s')}></div>
          <p className="section-subtitle" ref={scrollAnimate('animate__fadeInUp', '0.5s')}>
            {t('WHY_MEDGATE.SUBTITLE')}
          </p>
        </div>

        <div className="cards-container">
          <div className="card-row">
            {CARDS.map((card, i) => (
              <div key={card.title} className="feature-card" ref={scrollAnimate('animate__fadeInUp', `${i * 0.2 + 0.1}s`)}>
                <div className="card-content">
                  <div className="card-image" ref={scrollAnimate('animate__bounceIn', `${i * 0.2 + 0.4}s`)}>
                    <img src={card.image} alt={t(card.title)} />
                  </div>
                  <h3 className="card-title">{t(card.title)}</h3>
                  <p className="card-description">{t(card.description)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
