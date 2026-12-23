import { useTranslation } from 'react-i18next';
import './about-us-slider.scoped.scss';

const SLIDES = [
  { key: 'VISION', interval: 10000 },
  { key: 'MISSION', interval: 2000 },
];

/** Driven by Bootstrap's data API; keep the class names static so it can manage them. */
export function AboutUsSlider() {
  const { t } = useTranslation();

  return (
    <div className="carousel-wrapper my-4">
      <div id="carouselExampleDark" className="carousel carousel-dark slide w-100">
        <div className="carousel-indicators custom-indicators">
          {SLIDES.map((slide, i) => (
            <button
              key={slide.key}
              type="button"
              data-bs-target="#carouselExampleDark"
              data-bs-slide-to={i}
              className={i === 0 ? 'active' : undefined}
              aria-current={i === 0 ? 'true' : undefined}
              aria-label={t(`CAROUSEL-2.SLIDE${i + 1}_LABEL`)}
            ></button>
          ))}
        </div>

        <div className="carousel-inner">
          {SLIDES.map((slide, i) => (
            <div key={slide.key} className={i === 0 ? 'carousel-item active' : 'carousel-item'} data-bs-interval={slide.interval}>
              <div style={{ minHeight: '200px' }}>
                <div className="carousel-caption d-flex flex-column justify-content-center align-items-center h-100">
                  <h5>{t(`CAROUSEL-2.${slide.key}.TITLE`)}</h5>
                  <p>{t(`CAROUSEL-2.${slide.key}.DESCRIPTION`)}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleDark" data-bs-slide="prev" aria-label={t('CAROUSEL-2.PREV')}>
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">{t('CAROUSEL-2.PREV')}</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleDark" data-bs-slide="next" aria-label={t('CAROUSEL-2.NEXT')}>
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">{t('CAROUSEL-2.NEXT')}</span>
        </button>
      </div>
    </div>
  );
}
