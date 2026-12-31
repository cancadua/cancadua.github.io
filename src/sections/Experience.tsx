import { experience } from '../content';

export const Experience = () => (
  <section id="experience">
    <h2>Experience</h2>
    <h3 className="company">{experience.company}</h3>
    <ul className="roles">
      {experience.roles.map(({ title, date }) => (
        <li key={title}>
          <h4>{title}</h4>
          <p className="date">{date}</p>
        </li>
      ))}
    </ul>
  </section>
);
