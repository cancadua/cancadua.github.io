import { experience } from './content';

export const Experience = () => (
  <section id="experience">
    <h2>Experience</h2>
    <ul className="jobs">
      {experience.map(({ role, company, date, text }) => (
        <li key={date}>
          <p className="date">{date}</p>
          <div>
            <h3>{role}</h3>
            <p className="company">{company}</p>
            <p>{text}</p>
          </div>
        </li>
      ))}
    </ul>
  </section>
);
