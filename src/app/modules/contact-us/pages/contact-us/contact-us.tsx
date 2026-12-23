import { Contact } from '@modules/contact-us/components/contact/contact';
import { ReusableHero } from '@shared/components/reusable-hero/reusable-hero';

export function ContactUsPage() {
  return (
    <>
      <app-reusable-hero title="Contact Us"><ReusableHero title="Contact Us" /></app-reusable-hero>
      <app-contact><Contact /></app-contact>
    </>
  );
}
