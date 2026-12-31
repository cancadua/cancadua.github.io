import { useState } from 'preact/hooks';
import { Screen } from '../components/Screen';
import { tavern } from '../content';

const shots = tavern.features.map(({ image, alt }) => ({
  src: `/${image}-1680.webp`,
  srcset: `/${image}-840.webp 840w, /${image}-1680.webp 1680w`,
  sizes: '(min-width: 1290px) 1150px, 92vw',
  alt,
}));

/** The main project: one large screen that changes with the selected feature. */
export const Showcase = () => {
  const [active, setActive] = useState(0);
  const { name, date, text, features, stack, links } = tavern;

  return (
    <article className="showcase">
      <header>
        <div>
          <h3>{name}</h3>
          <p className="date">{date}</p>
          <p>{text}</p>
        </div>
        <p className="links">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </p>
      </header>

      <Screen shots={shots} active={active} />

      <fieldset className="features" aria-label="Features">
        {features.map((feature, i) => (
          <button
            key={feature.title}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            onPointerEnter={(event) => event.pointerType === 'mouse' && setActive(i)}
          >
            <strong>{feature.title}</strong>
            <span>{feature.text}</span>
          </button>
        ))}
      </fieldset>

      <ol className="stack" aria-label="How it is built">
        {stack.map(({ part, tech, host }) => (
          <li key={part}>
            <span>{part}</span>
            <strong>{tech}</strong>
            <span>on {host}</span>
          </li>
        ))}
      </ol>
    </article>
  );
};
