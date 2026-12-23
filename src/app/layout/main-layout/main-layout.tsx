import { useEffect } from 'react';
import { Outlet, useLocation, useMatches, useNavigation } from 'react-router';
import { Loader } from '@shared/components/loader/loader';
import { Footer } from '../footer/footer';
import { Header } from '../header/header';
import './main-layout.scoped.scss';

export function MainLayout() {
  const isNavigating = useNavigation().state !== 'idle';
  const { pathname } = useLocation();
  const title = (useMatches().at(-1)?.handle as { title?: string } | undefined)?.title;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    if (title) document.title = title;
  }, [title]);

  return (
    <div className="main-layout">
      {isNavigating && (
        <app-loader>
          <Loader />
        </app-loader>
      )}
      <header className="header">
        <div className="header-container">
          <app-header>
            <Header />
          </app-header>
        </div>
      </header>

      <main className="page-content">
        <div className="main-container">
          <router-outlet></router-outlet>
          <Outlet />
        </div>
      </main>

      <footer className="footer">
        <div className="footer-container">
          <app-footer>
            <Footer />
          </app-footer>
        </div>
      </footer>
    </div>
  );
}
