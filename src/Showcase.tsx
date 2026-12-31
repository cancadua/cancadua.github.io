import { useState } from 'react';
import { tavern } from './content';

/** The main project: one large screen that changes with the selected feature. */
export const Showcase = () => {
  const [active, setActive] = useState(0);
  const [previous, setPrevious] = useState(0);
  const { name, text, features, stack, links } = tavern;

  const show = (index: number) => {
    if (index === active) return;
    setPrevious(active);
    setActive(index);
  };

  return (
    <article className="showcase">
      <header>
        <div>
          <h3>{name}</h3>
          <p>{text}</p>
        </div>
        <p className="links">
          {links.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
        </p>
      </header>

      <div className="screen">
        {features.map(({ image, alt }, i) => (
          <img
            key={image}
            className={i === active ? 'active' : i === previous ? 'previous' : undefined}
            src={`/${image}-1680.webp`}
            srcSet={`/${image}-840.webp 840w, /${image}-1680.webp 1680w`}
            sizes="(min-width: 1290px) 1150px, 92vw"
            width="1680"
            height="945"
            loading="lazy"
            alt={alt}
            aria-hidden={i !== active}
          />
        ))}
        <span key={active} className={active === previous ? 'wipe idle' : 'wipe'} aria-hidden="true" />
      </div>

      <div className="features" role="group" aria-label="Features">
        {features.map((feature, i) => (
          <button
            key={feature.title}
            type="button"
            aria-pressed={i === active}
            onClick={() => show(i)}
            onPointerEnter={(event) => event.pointerType === 'mouse' && show(i)}
          >
            <strong>{feature.title}</strong>
            <span>{feature.text}</span>
          </button>
        ))}
      </div>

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
