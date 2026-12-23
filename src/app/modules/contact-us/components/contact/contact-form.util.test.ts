import { describe, expect, it } from 'vitest';
import { EMPTY_FORM, validate } from './contact-form.util';

describe('contact form validation', () => {
  it('requires name, email and message only', () => {
    expect(validate(EMPTY_FORM)).toEqual({ name: 'required', email: 'required', message: 'required' });
  });

  it('flags a malformed email', () => {
    expect(validate({ ...EMPTY_FORM, email: 'bad' }).email).toBe('email');
  });
});
