import { useState } from 'preact/hooks';

export interface Shot {
  src: string;
  srcset?: string;
  sizes?: string;
  alt: string;
}

/** Stacked screenshots. A white line sweeps across to uncover the active one. */
export const Screen = ({ shots, active }: { shots: Shot[]; active: number }) => {
  const [shown, setShown] = useState({ active, previous: active });
  if (shown.active !== active) setShown({ active, previous: shown.active });
  const { previous } = shown;

  return (
    <div className="screen">
      {shots.map((shot, i) => (
        <img
          key={shot.src}
          className={i === active ? 'active' : i === previous ? 'previous' : undefined}
          {...shot}
          width="1680"
          height="945"
          loading="lazy"
          aria-hidden={i !== active}
        />
      ))}
      {active !== previous && <span key={active} className="wipe" aria-hidden="true" />}
    </div>
  );
};
