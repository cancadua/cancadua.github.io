import { useEffect, useState } from 'react';
import { Contact } from './Contact';
import { Earlier } from './Earlier';
import { Experience } from './Experience';
import { Hero } from './Hero';
import { Nav } from './Nav';
import { Showcase } from './Showcase';

/** The page is rendered at build time, so the year is corrected in the browser. */
const Year = () => {
  const [year, setYear] = useState(() => new Date(__BUILD_TIME__).getUTCFullYear());
  useEffect(() => setYear(new Date().getFullYear()), []);
  return year;
};

export const App = () => (
  <>
    <a className="skip" href="#about">Skip to content</a>
    <header>
      <Nav />
    </header>

    <main>
      <Hero />

      <Experience />

      <section id="projects" className="right">
        <h2>Projects</h2>
        <Showcase />
        <Earlier />
      </section>

      <Contact />
    </main>

    <footer>Adrian Galus | <Year /></footer>
  </>
);
