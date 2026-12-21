import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { I18nProvider } from './i18n/index.jsx';
import { restoreDeepLink } from './lib/router.js';
import { captureSource } from './lib/source.js';
import './index.css';

// Turn the GitHub Pages 404 bounce (and old ?p= links) back into a clean URL
// before React reads the location.
// Remember which link brought this visit (for the WhatsApp message), before the
// URL is tidied up.
captureSource();
restoreDeepLink();

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <I18nProvider>
      <App />
    </I18nProvider>
  </React.StrictMode>
);
