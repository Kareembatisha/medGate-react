import { useLayoutEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FAQS } from '@modules/faqs/data/faqs.data';
import { scrollAnimate } from '@shared/directives/scroll-animate';
import './faq.scoped.scss';

export function Faq() {
  const { t } = useTranslation();
  const [openIds, setOpenIds] = useState<ReadonlySet<number>>(new Set());
  const list = useRef<HTMLDivElement>(null);

  // Toggled through classList so React does not wipe the scroll animation classes.
  useLayoutEffect(() => {
    list.current?.querySelectorAll('.faq-item').forEach((item, i) => item.classList.toggle('active', openIds.has(i + 1)));
  }, [openIds]);

  const toggle = (id: number) =>
    setOpenIds((current) => {
      const next = new Set(current);
      if (!next.delete(id)) next.add(id);
      return next;
    });

  return (
    <div className="faq-container">
      <div className="faq-list" ref={list}>
        {FAQS.map((faq, i) => {
          const isOpen = openIds.has(faq.id);
          return (
            <div key={faq.id} className="faq-item" ref={scrollAnimate('animate__fadeInUp', `${i * 0.1}s`)}>
              <div className="faq-question" onClick={() => toggle(faq.id)}>
                <span className="question-text">{t(faq.question)}</span>
                <div className="toggle-icon">
                  <i key={String(isOpen)} className={isOpen ? 'fas fa-minus light-icon' : 'fas fa-plus light-icon'}></i>
                </div>
              </div>
              <div className={isOpen ? 'faq-answer show' : 'faq-answer'}>
                <p>{t(faq.answer)}</p>
                {faq.id === 1 && isOpen && (
                  <div className="helpful-section">
                    <div className="helpful-question">
                      <span>{t('faq.helpful')}</span>
                    </div>
                    <div className="helpful-buttons">
                      <button className="helpful-btn like-btn">
                        <i className="fas fa-thumbs-up fa-2x helpful-icon"></i>
                      </button>
                      <button className="helpful-btn dislike-btn">
                        <i className="fas fa-thumbs-down fa-2x helpful-icon"></i>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
