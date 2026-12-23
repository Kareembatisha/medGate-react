import { Faq } from '@modules/faqs/components/faq/faq';
import { GetStarted } from '@modules/home/components/get-started/get-started';
import { ReusableHero } from '@shared/components/reusable-hero/reusable-hero';

export function FaqsPage() {
  return (
    <>
      <app-reusable-hero title="FAQs"><ReusableHero title="FAQs" /></app-reusable-hero>
      <app-faq><Faq /></app-faq>
      <app-get-started><GetStarted /></app-get-started>
    </>
  );
}
