import { mockDelay } from '@core/mock/mock-delay';
import type { ContactRepository } from './contact.repository';

export const contactMockRepository: ContactRepository = {
  send: () => mockDelay(),
};
