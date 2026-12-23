import { useEffect, useState } from 'react';
import { DiscoverMedgate } from '@modules/home/components/discover-medgate/discover-medgate';
import { GetStarted } from '@modules/home/components/get-started/get-started';
import { HeroSection } from '@modules/home/components/hero-section/hero-section';
import { WhyMedgate } from '@modules/home/components/why-medgate/why-medgate';
import { ServicesSection } from '@modules/services/components/services-section/services-section';
import { Loader } from '@shared/components/loader/loader';

export function HomePage() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <app-loader>
        <Loader />
      </app-loader>
    );
  }

  return (
    <>
      <app-hero-section><HeroSection /></app-hero-section>
      <app-services><ServicesSection /></app-services>
      <app-why-medgate><WhyMedgate /></app-why-medgate>
      {/* <app-our-partners><OurPartners /></app-our-partners> */}
      <app-discover-medgate><DiscoverMedgate /></app-discover-medgate>
      <app-get-started><GetStarted /></app-get-started>
    </>
  );
}
