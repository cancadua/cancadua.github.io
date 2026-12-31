import { useId, useState } from 'react';
import type { Project } from './content';
import { Tags } from './Tags';

export const ProjectCard = ({ project }: { project: Project }) => {
  const [open, setOpen] = useState(false);
  const id = useId();
  const { name, image, text, tags, links } = project;

  return (
    <article className={`project${open ? ' open' : ''}`}>
      <a className="shot" href={links[0]!.href} aria-label={`${name}: ${links[0]!.label}`}>
        <img src={image} width="960" height="540" loading="lazy" alt="" />
      </a>
      <div className="project-body">
        <h3>
          <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
            {name}
            <span className="arrow" aria-hidden="true" />
          </button>
        </h3>
        <div id={id} className="fold" inert={!open}>
          <div className="description">
            <p>{text}</p>
            <Tags items={tags} />
            <p className="links">
              {links.map((link) => <a key={link.href} href={link.href} aria-label={`${name}: ${link.label}`}>{link.label}</a>)}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
};
