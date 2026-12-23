import type { ServiceCard, ServiceDetails } from '../model/service.model';

const SOURCES = [
  { key: 'MEDICAL_DEVICE_MARKETING_AUTH', icon: 'mdma', image: 'device' },
  { key: 'UNIQUE_DEVICE_IDENTIFICATION', icon: 'UDI', image: 'medical' },
  { key: 'NCMDR', icon: 'NCMDR', image: 'NCMDR' },
  { key: 'IMPORTATION_DISTRIBUTION', icon: 'Importation', image: 'Importation' },
  { key: 'AUTHORIZED_REPRESENTATIVE', icon: 'ar', image: 'AR' },
  { key: 'PRODUCT_CLASSIFICATION_SYSTEM', icon: 'PCS', image: 'PCS' },
];

export const SERVICE_CARDS: ServiceCard[] = SOURCES.map(({ key, icon }, i) => ({
  id: i + 1,
  title: `SERVICES.${key}`,
  flipDescription: `SERVICES.${key}_DESC`,
  icon: `assets/${icon}-icon.svg`,
}));

export const SERVICE_DETAILS: ServiceDetails[] = SOURCES.map(({ key, image }, i) => ({
  id: i + 1,
  title: `SERVICES.${key}`,
  description: `SERVICES.${key}_DESC`,
  longDescription: `SERVICES.${key}_LONG_DESC`,
  image: `assets/${image}-img.png`,
}));
