import { createHashRouter } from 'react-router';
import { MainLayout } from './layout/main-layout/main-layout';
import { mainRoutes } from './modules/main.routes';

export const router = createHashRouter([
  {
    path: '/',
    element: (
      <>
        <router-outlet></router-outlet>
        <app-main-layout>
          <MainLayout />
        </app-main-layout>
      </>
    ),
    HydrateFallback: () => null,
    children: mainRoutes,
  },
]);
