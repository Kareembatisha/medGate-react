const apiUrl: string = import.meta.env.VITE_API_URL ?? '';

export const environment = {
  production: import.meta.env.PROD,
  apiUrl: apiUrl || 'https://your-api-domain.com/api/contact',
  useMock: apiUrl === '',
};
