import { useParams } from 'react-router';
import { GetStarted } from '@modules/home/components/get-started/get-started';
import { ServiceDescription } from '@modules/services/components/service-description/service-description';
import { ServiceDetailsHero } from '@modules/services/components/service-details-hero/service-details-hero';
import { ServicesSection } from '@modules/services/components/services-section/services-section';
import { SERVICE_DETAILS } from '@modules/services/data/services.data';

export function ServiceDetailsPage() {
  const { id } = useParams();
  const service = SERVICE_DETAILS.find((item) => item.id.toString() === id);

  // The Angular page fails to render an unknown id; show an empty page between header and footer.
  if (!service) return null;

  return (
    <>
      <app-service-details-hero>
        <ServiceDetailsHero title={service.title} description={service.description} imageUrl={service.image} />
      </app-service-details-hero>
      <app-service-description>
        <ServiceDescription subTitle={service.title} description={service.longDescription} />
      </app-service-description>
      <app-services><ServicesSection showOnlyThree /></app-services>
      <app-get-started><GetStarted /></app-get-started>
    </>
  );
}
