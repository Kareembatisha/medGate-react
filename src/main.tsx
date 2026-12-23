import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Same order as angular.json: vendor styles first, then global, then component styles.
import 'bootstrap/dist/css/bootstrap.min.css';
import 'animate.css/animate.min.css';
// Imported as CSS so Vite resolves the icon font URLs.
import '@fortawesome/fontawesome-free/css/fontawesome.min.css';
import '@fortawesome/fontawesome-free/css/solid.min.css';
import '@fortawesome/fontawesome-free/css/regular.min.css';
import '@fortawesome/fontawesome-free/css/brands.min.css';
import './styles/global.scss';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import '@core/i18n/i18n';
import { App } from './app/app';

const root = document.querySelector('app-root');
if (!root) throw new Error('<app-root> is missing from index.html');

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
