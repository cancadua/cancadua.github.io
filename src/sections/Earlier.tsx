import { useState } from 'preact/hooks';
import { Screen } from '../components/Screen';
import { earlierProjects } from '../content';

const shots = earlierProjects.map(({ name, image }) => ({ src: image, alt: `${name} screenshot` }));

export const Earlier = () => {
  const [active, setActive] = useState(0);

  return (
    <div className="earlier">
      <h3>Earlier projects</h3>
      <p>Student work from my computer science degree.</p>
      <div className="earlier-body">
        <ul>
          {earlierProjects.map(({ name, date, image, text, tech, links }, i) => (
            <li
              key={name}
              className={i === active ? 'active' : undefined}
              onPointerEnter={() => setActive(i)}
              onFocusIn={() => setActive(i)}
            >
              <img src={image} width="960" height="540" loading="lazy" alt="" />
              <h4>{name}</h4>
              <p className="date">{date}</p>
              <p>{text}</p>
              <p className="tech">{tech}</p>
              <p className="links">
                {links.map((link) => (
                  <a key={link.href} href={link.href} aria-label={`${name}: ${link.label}`}>
                    {link.label}
                  </a>
                ))}
              </p>
            </li>
          ))}
        </ul>
        <Screen shots={shots} active={active} />
      </div>
    </div>
  );
};
