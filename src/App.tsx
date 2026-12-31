import { Backdrop } from './components/Backdrop';
import { Nav } from './components/Nav';
import { Contact } from './sections/Contact';
import { Experience } from './sections/Experience';
import { Hero } from './sections/Hero';
import { Projects } from './sections/Projects';

export const App = () => (
  <>
    <Backdrop />
    <a className="skip" href="#about">
      Skip to content
    </a>
    <header className="top">
      <Nav />
    </header>
    <main>
      <Hero />
      <Experience />
      <Projects />
      <Contact />
    </main>
    <div className="horizon" aria-hidden="true" />
    <footer>Adrian Galus | {new Date().getFullYear()}</footer>
  </>
);
