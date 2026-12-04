import React from 'react';
import { createRoot } from 'react-dom/client';

// Fallback local para sans-serif caso o carregamento externo ainda esteja em andamento.
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-500.css';
import '@fontsource/inter/latin-700.css';
import App from './App.jsx';
import './styles.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
