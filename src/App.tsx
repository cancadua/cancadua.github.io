import { useEffect, useState } from 'react';
import { contact, earlierProjects, email, mainProject, skills } from './content';
import { CopyEmail } from './CopyEmail';
import { KnightSky } from './KnightSky';
import { KnightsTour } from './KnightsTour';
import { Nav } from './Nav';
import { ProjectCard } from './ProjectCard';
import { Tags } from './Tags';

const icons = {
  mail: 'M2 4h20v16H2zm2 3v11h16V7l-8 6zm1-1 7 5 7-5z',
  github:
    'M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.9 1.2 1.9 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8 0 3.2.9.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1 .9 2.2v3.3c0 .3.1.7.8.6A12 12 0 0 0 12 .3',
  linkedin:
    'M20.4 20.5h-3.5v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9v5.7H9.4V9h3.4v1.6c.5-.9 1.6-1.9 3.4-1.9 3.6 0 4.3 2.4 4.3 5.5zM5.3 7.4a2.1 2.1 0 1 1 0-4.1 2.1 2.1 0 0 1 0 4.1M7.1 20.5H3.6V9h3.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0',
};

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
      <section id="about">
        <div className="hello">
          <div>
            <h1>Hello, my name is Adrian.</h1>
            <p className="intro">
              I’m a frontend engineer in Kraków. For more than three years I’ve built enterprise ERP systems, mostly in
              Angular. After hours I build the backend too, <a href="#play">play chess</a> and read about space.
            </p>
          </div>
          <KnightSky />
        </div>
        <dl>
          {skills.map((skill) => (
            <div key={skill.title}>
              <dt>{skill.title}</dt>
              <dd><Tags items={skill.tags} /></dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="projects" className="right">
        <h2>Projects</h2>
        <ProjectCard project={mainProject} main />
        <div className="earlier">
          {earlierProjects.map((project) => <ProjectCard key={project.name} project={project} />)}
        </div>
      </section>

      <section id="play">
        <div className="split">
          <div>
            <h2>Your move</h2>
            <p className="intro">
              This is the knight’s tour, a puzzle more than a thousand years old. Visit all 25 squares, each exactly
              once. Dots mark your legal moves.
            </p>
          </div>
          <KnightsTour />
        </div>
      </section>

      <section id="contact" className="right">
        <h2>Contact</h2>
        <ul className="contact">
          {contact.map(({ label, href, icon }) => (
            <li key={href}>
              <a href={href}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d={icons[icon]} /></svg>
                {label}
              </a>
              {icon === 'mail' && <CopyEmail email={email} />}
            </li>
          ))}
        </ul>
      </section>
    </main>

    <footer>Adrian Galus | <Year /></footer>
  </>
);
