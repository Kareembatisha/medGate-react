import { environment } from '@env/environment';
import type { ContactRepository } from './contact.repository';

export const contactApiRepository: ContactRepository = {
  async send(request) {
    const response = await fetch(environment.apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/plain, */*' },
      body: JSON.stringify(request),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    // Angular's HttpClient also fails on a successful response whose body is not JSON.
    const body = await response.text();
    if (body) JSON.parse(body);
  },
};
