import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { HelmetProvider } from 'react-helmet-async';

// Redirect legacy hash URLs (e.g. /#/poke-infused-castor-oil) to clean paths
// so old shared links keep working after switching from HashRouter to BrowserRouter.
const hash = window.location.hash;
if (hash.startsWith('#/') && hash.length > 2) {
  const legacyPath = hash.slice(1);
  window.location.replace(window.location.origin + legacyPath + window.location.search);
}

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <HelmetProvider>
    <App />
  </HelmetProvider>
);