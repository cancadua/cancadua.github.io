import { useId, useState } from 'react';
import type { Project } from './content';
import { Tags } from './Tags';

interface Props {
  project: Project;
  main?: boolean;
}

export const ProjectCard = ({ project, main = false }: Props) => {
  const [open, setOpen] = useState(main);
  const id = useId();
  const { name, image, text, points, tags, links } = project;

  return (
    <article className={`project${main ? ' main' : ''}${open ? ' open' : ''}`}>
      <a className="shot" href={links[0]!.href} aria-label={`${name}: ${links[0]!.label}`}>
        <img src={image} width="960" height="540" alt="" />
      </a>
      <div className="project-body">
        <h3>
          <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
            {name}
            <span className="arrow" aria-hidden="true" />
          </button>
        </h3>
        <div id={id} className="description" hidden={!open}>
          <p>{text}</p>
          {points && <ul className="points">{points.map((point) => <li key={point}>{point}</li>)}</ul>}
          <Tags items={tags} />
          <p className="links">
            {links.map((link) => <a key={link.href} href={link.href} aria-label={`${name}: ${link.label}`}>{link.label}</a>)}
          </p>
        </div>
      </div>
    </article>
  );
};
