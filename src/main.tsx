import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/montserrat';
import './styles.css';
import { App } from './App';

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// The production build is prerendered, the dev server starts with an empty page.
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
