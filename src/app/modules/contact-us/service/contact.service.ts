import { useState } from 'react';
import { contactRepository } from '@providers';
import type { ContactRequest } from '../model/contact.model';

export function useContactService() {
  const [isSending, setSending] = useState(false);

  const send = async (request: ContactRequest): Promise<boolean> => {
    setSending(true);
    try {
      await contactRepository.send(request);
      return true;
    } catch (error) {
      console.error('Send message failed:', error);
      return false;
    } finally {
      setSending(false);
    }
  };

  return { isSending, send };
}
