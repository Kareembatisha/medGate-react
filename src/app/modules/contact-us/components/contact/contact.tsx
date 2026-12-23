import { useState, type ChangeEvent, type FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import Swal from 'sweetalert2';
import { useContactService } from '@modules/contact-us/service/contact.service';
import { scrollAnimate } from '@shared/directives/scroll-animate';
import { EMPTY_FORM, validate, type ContactForm } from './contact-form.util';
import './contact.scoped.scss';

const toast = (icon: 'success' | 'error', title: string) =>
  void Swal.fire({ toast: true, position: 'top-end', icon, title, showConfirmButton: false, timer: 3000, timerProgressBar: true });

export function Contact() {
  const { t } = useTranslation();
  const { isSending, send } = useContactService();
  const [form, setForm] = useState<ContactForm>(EMPTY_FORM);
  const [touched, setTouched] = useState<Partial<Record<keyof ContactForm, boolean>>>({});
  const errors = validate(form);
  const isInvalid = Object.values(errors).some(Boolean);
  const showError = (name: keyof typeof errors) => Boolean(touched[name] && errors[name]);

  const field = (name: keyof ContactForm) => ({
    id: name,
    value: form[name],
    onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm((current) => ({ ...current, [name]: event.target.value })),
    onBlur: () => setTouched((current) => ({ ...current, [name]: true })),
  });

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (isInvalid) return;
    const sent = await send({
      name: form.name,
      email: form.email,
      phone: form.number,
      message: form.message,
      company_name: form.companyName,
    });
    if (sent) {
      setForm(EMPTY_FORM);
      setTouched({});
      toast('success', t('CONTACT.TOAST.SUCCESS'));
    } else {
      toast('error', t('CONTACT.TOAST.ERROR'));
    }
  };

  return (
    <div className="contact-container">
      <div className="content-wrapper">
        <div className="left-content">
          <div className="section-title" ref={scrollAnimate('animate__fadeInLeft')}>
            <div className="subheading">{t('CONTACT.SUBHEADING')}</div>
            <div className="content">
              <h2>
                {` ${t('CONTACT.TITLE')} `}
                <span className="highlight-us">{t('CONTACT.US')}</span>
              </h2>
              <p>{t('CONTACT.DESCRIPTION')}</p>
            </div>
          </div>

          <div className="contact-info" ref={scrollAnimate('animate__fadeInLeft', '0.2s')}>
            <div className="contact-row">
              <div className="icon"><i className="fas fa-envelope"></i></div>
              <span>{t('CONTACT.EMAIL')}</span>
            </div>
            <div className="contact-row">
              <div className="icon"><i className="fas fa-phone"></i></div>
              <span>{t('CONTACT.PHONE')}</span>
            </div>
            <div className="contact-row">
              <div className="icon"><i className="fas fa-map-marker-alt"></i></div>
              <span>{t('CONTACT.ADDRESS')}</span>
            </div>
          </div>

          <div className="bottom-left-image" ref={scrollAnimate('animate__zoomIn', '0.4s')}>
            <div className="placeholder-image">
              <img src="assets/contact-us-img.svg" alt={t('CONTACT.IMAGE_ALT')} />
            </div>
          </div>
        </div>

        <div className="right-content" ref={scrollAnimate('animate__fadeInRight', '0.3s')}>
          <form className="contact-form" onSubmit={(event) => void submit(event)} noValidate>
            <div className="form-group" ref={scrollAnimate('animate__fadeInUp', '0.4s')}>
              <label htmlFor="name">
                <i className="fas fa-user"></i>
                {` ${t('CONTACT.FORM.NAME')} `}
              </label>
              <input type="text" {...field('name')} placeholder={t('CONTACT.FORM.NAME_PLACEHOLDER')} className={showError('name') ? 'invalid' : undefined} />
              {showError('name') && <div className="error-message">{t('CONTACT.FORM.REQUIRED')}</div>}
            </div>

            <div className="form-group" ref={scrollAnimate('animate__fadeInUp', '0.5s')}>
              <label htmlFor="number">
                <i className="fas fa-phone"></i>
                {` ${t('CONTACT.FORM.NUMBER')} `}
              </label>
              <input type="tel" {...field('number')} placeholder={t('CONTACT.FORM.NUMBER_PLACEHOLDER')} />
            </div>

            <div className="form-group" ref={scrollAnimate('animate__fadeInUp', '0.6s')}>
              <label htmlFor="email">
                <i className="fas fa-envelope"></i>
                {` ${t('CONTACT.FORM.EMAIL')} `}
              </label>
              <input type="email" {...field('email')} placeholder={t('CONTACT.FORM.EMAIL_PLACEHOLDER')} className={showError('email') ? 'invalid' : undefined} />
              {showError('email') && (
                <div className="error-message">
                  <span>{t(errors.email === 'required' ? 'CONTACT.FORM.REQUIRED' : 'CONTACT.FORM.INVALID_EMAIL')}</span>
                </div>
              )}
            </div>

            <div className="form-group" ref={scrollAnimate('animate__fadeInUp', '0.7s')}>
              <label htmlFor="companyName">
                <i className="fas fa-building"></i>
                {` ${t('CONTACT.FORM.COMPANY')} `}
              </label>
              <input type="text" {...field('companyName')} placeholder={t('CONTACT.FORM.COMPANY_PLACEHOLDER')} />
            </div>

            <div className="form-group" ref={scrollAnimate('animate__fadeInUp', '0.8s')}>
              <label htmlFor="message">
                <i className="fas fa-comment-dots"></i>
                {` ${t('CONTACT.FORM.MESSAGE')} `}
              </label>
              <textarea rows={5} {...field('message')} placeholder={t('CONTACT.FORM.MESSAGE_PLACEHOLDER')} className={showError('message') ? 'invalid' : undefined}></textarea>
              {showError('message') && <div className="error-message">{t('CONTACT.FORM.REQUIRED')}</div>}
            </div>

            <button type="submit" className="submit-btn" ref={scrollAnimate('animate__fadeInUp', '1s')} disabled={isInvalid || isSending}>
              {isSending ? (
                <div className="loading-container">
                  <div className="spinner"></div>
                  <span>{t('CONTACT.FORM.SENDING')}</span>
                </div>
              ) : (
                <span>{t('CONTACT.FORM.SEND')}</span>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
