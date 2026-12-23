export const EMPTY_FORM = { name: '', number: '', email: '', companyName: '', message: '' };
export type ContactForm = typeof EMPTY_FORM;

// The pattern behind Angular's Validators.email, so the same addresses are accepted.
const EMAIL_RE =
  /^(?=.{1,254}$)(?=.{1,64}@)[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

export function validate(form: ContactForm) {
  return {
    name: form.name === '' ? 'required' : null,
    email: form.email === '' ? 'required' : EMAIL_RE.test(form.email) ? null : 'email',
    message: form.message === '' ? 'required' : null,
  } as const;
}
