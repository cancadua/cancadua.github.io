import { earlier, links, skills, tavern } from './content';
import { KnightsTour } from './KnightsTour';
import { Scene } from './Scene';

export const App = () => (
  <>
    <header className="hero">
      <nav aria-label="Main">
        <a href="#work">Work</a>
        <a href="#skills">Skills</a>
        <a href="#play">Off the clock</a>
        <a href="#contact">Contact</a>
      </nav>
      <div className="intro">
        <h1>Adrian Galus</h1>
        <p>
          Frontend engineer in Kraków. For more than three years I’ve built enterprise ERP systems, mostly in Angular.
          After hours I build the backend too.
        </p>
        <div className="actions">
          <a className="button solid" href="#work">See my work</a>
          <a className="button" href={`mailto:${links.email}`}>Email me</a>
        </div>
      </div>
      <Scene />
    </header>

    <main>
      <section id="work" className="band night">
        <div className="lead">
          <div>
            <h2>KC Lord’s Tavern</h2>
            <p>
              Guides and planning tools for players of the game King’s Choice. I designed and built all of it: an
              Angular 22 site, an ASP.NET Core API and a PostgreSQL database.
            </p>
            <div className="actions">
              <a className="button solid" href={tavern.live}>Visit the site</a>
              <a className="button" href={tavern.frontend}>Frontend code</a>
              <a className="button" href={tavern.api}>API code</a>
            </div>
          </div>
          <div className="shots">
            <img src="/kc-home.webp" width="1440" height="900" alt="KC Lord’s Tavern home page with search and a list of event guides" />
            <img src="/kc-tool.webp" width="1440" height="1000" loading="lazy" alt="The Uncharted Waters planning tool with lists of populated and vacant cities" />
          </div>
        </div>
        <div className="notes">
          {tavern.notes.map((note) => (
            <div key={note.title}>
              <h3>{note.title}</h3>
              <p>{note.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="skills" className="band day">
        <h2>What I work with</h2>
        <dl>
          {skills.map((skill) => (
            <div key={skill.title}>
              <dt>{skill.title}</dt>
              <dd>{skill.text}</dd>
            </div>
          ))}
        </dl>
        <h2>Earlier projects</h2>
        <p>Built while I was studying computer science, in 2022 and 2023.</p>
        <ul className="earlier">
          {earlier.map((project) => (
            <li key={project.name}>
              <h3>{project.name}</h3>
              <p>{project.text}</p>
              <span>
                {project.live && <a href={project.live} aria-label={`${project.name} demo`}>Demo</a>}
                <a href={project.code} aria-label={`${project.name} code`}>Code</a>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section id="play" className="band wine">
        <div className="split">
          <div>
            <h2>Off the clock</h2>
            <p>I play chess and competitive games, read about astronomy and get lost in fantasy worlds.</p>
            <p>
              Here is an old chess puzzle, the knight’s tour. Visit all 25 squares, each exactly once. The outlined
              squares are your legal moves.
            </p>
          </div>
          <KnightsTour />
        </div>
      </section>
    </main>

    <footer id="contact" className="band dusk">
      <h2>Your move</h2>
      <p>Write to me about a role, a project or a good chess opening.</p>
      <a className="mail" href={`mailto:${links.email}`}>{links.email}</a>
      <div className="actions">
        <a className="button" href={links.github}>GitHub</a>
        <a className="button" href={links.linkedin}>LinkedIn</a>
      </div>
    </footer>
  </>
);
