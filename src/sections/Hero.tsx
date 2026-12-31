import { LiveHeading } from '../components/LiveHeading';
import { email, skills } from '../content';

export const Hero = () => (
  <section id="about" className="duo hero">
    <div className="planet" aria-hidden="true" />
    <div className="start">
      <LiveHeading as="h1" lines={['Hello, my', 'name is Adrian.']} />
      <p className="role">Frontend engineer in Kraków</p>
      <p>I build enterprise applications, mostly in Angular. After hours I build the backend too.</p>
      <div className="actions">
        <a className="button solid" href="#projects">
          See my work
        </a>
        <a className="button" href={`mailto:${email}`}>
          Email me
        </a>
      </div>
    </div>
    <dl className="end">
      {skills.map((skill) => (
        <div key={skill.title}>
          <dt>{skill.title}</dt>
          <dd>{skill.items}</dd>
        </div>
      ))}
    </dl>
  </section>
);
