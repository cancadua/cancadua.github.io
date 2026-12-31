import { hydrate, render } from 'preact';
import '@fontsource-variable/montserrat';
import './styles/index.css';
import { App } from './App';

const root = document.getElementById('root')!;

// The production build is prerendered, the dev server starts with an empty page.
if (root.hasChildNodes()) hydrate(<App />, root);
else render(<App />, root);
