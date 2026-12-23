import type { ContactRequest } from '../model/contact.model';

export interface ContactRepository {
  send(request: ContactRequest): Promise<void>;
}
