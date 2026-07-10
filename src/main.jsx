import React from 'react';
import { createRoot } from 'react-dom/client';
// Polices embarquées dans le build (pas de CDN : l'app fonctionne hors ligne).
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/inter/800.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import App from './App.jsx';
import { initPWA } from './pwa.js';
import './styles.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

// Installation locale (service worker + invite d'installation).
initPWA();
