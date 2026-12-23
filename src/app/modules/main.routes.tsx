import type { RouteObject } from 'react-router';

export const mainRoutes: RouteObject[] = [
  {
    index: true,
    handle: { title: 'Home' },
    lazy: async () => {
      const { HomePage } = await import('./home/pages/home/home');
      return { element: <app-home><HomePage /></app-home> };
    },
  },
  {
    path: 'services',
    handle: { title: 'Our Services' },
    lazy: async () => {
      const { ServicesPage } = await import('./services/pages/services-page/services-page');
      return { element: <app-services-page><ServicesPage /></app-services-page> };
    },
  },
  {
    path: 'services/:id',
    handle: { title: 'Service Details' },
    lazy: async () => {
      const { ServiceDetailsPage } = await import('./services/pages/service-details/service-details');
      return { element: <app-service-details><ServiceDetailsPage /></app-service-details> };
    },
  },
  {
    path: 'contact-us',
    handle: { title: 'Contact Us' },
    lazy: async () => {
      const { ContactUsPage } = await import('./contact-us/pages/contact-us/contact-us');
      return { element: <app-contact-us><ContactUsPage /></app-contact-us> };
    },
  },
  {
    path: 'faqs',
    handle: { title: 'FAQs' },
    lazy: async () => {
      const { FaqsPage } = await import('./faqs/pages/faqs/faqs');
      return { element: <app-faqs><FaqsPage /></app-faqs> };
    },
  },
  {
    path: 'about-us',
    handle: { title: 'About Us' },
    lazy: async () => {
      const { AboutUsPage } = await import('./about-us/pages/about-us/about-us');
      return { element: <app-about-us><AboutUsPage /></app-about-us> };
    },
  },
  { path: '*', element: null },
];
