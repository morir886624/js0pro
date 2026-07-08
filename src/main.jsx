import React from 'react';
import { createRoot } from 'react-dom/client';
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
