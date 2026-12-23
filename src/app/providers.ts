import { environment } from '@env/environment';
import { contactApiRepository } from '@modules/contact-us/repository/contact-api.repository';
import { contactMockRepository } from '@modules/contact-us/repository/contact-mock.repository';

export const contactRepository = environment.useMock ? contactMockRepository : contactApiRepository;
