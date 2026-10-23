import './polyfills';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/anek-malayalam';
import '@fontsource-variable/noto-serif-malayalam';
import '@fontsource-variable/newsreader';
import '@fontsource-variable/newsreader/wght-italic.css';
import './index.css';
import App from './App.jsx';
import ErrorBoundary from './components/ErrorBoundary';
import Crashed from './components/Crashed';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary fallback={<Crashed />}>
      <App />
    </ErrorBoundary>
  </StrictMode>,
);
