import { ServiceHero } from '@modules/services/components/service-hero/service-hero';
import { ServicesSection } from '@modules/services/components/services-section/services-section';

export function ServicesPage() {
  return (
    <>
      <app-service-hero><ServiceHero /></app-service-hero>
      <app-services><ServicesSection showViewButton={false} /></app-services>
    </>
  );
}
