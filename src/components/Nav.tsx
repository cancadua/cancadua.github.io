import { useEffect, useRef, useState } from 'preact/hooks';

const sections = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export const Nav = () => {
  const [active, setActive] = useState('about');
  const [hovered, setHovered] = useState<string | null>(null);
  const [marker, setMarker] = useState<{ left: number; width: number } | null>(null);
  const nav = useRef<HTMLElement>(null);
  const marked = hovered ?? active;

  // One line slides to the hovered link, or back to the current section.
  useEffect(() => {
    const place = () => {
      const link = nav.current!.querySelector<HTMLElement>(`[data-section="${marked}"]`)!;
      setMarker({ left: link.offsetLeft, width: link.offsetWidth });
    };
    place();
    document.fonts.ready.then(place);
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [marked]);

  useEffect(() => {
    const update = () => {
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const passed = sections.filter(
        ({ id }) => document.getElementById(id)!.getBoundingClientRect().top <= window.innerHeight * 0.4
      );
      setActive((atEnd ? sections.at(-1) : (passed.at(-1) ?? sections[0]))!.id);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <nav
      ref={nav}
      aria-label="Main"
      className={marker ? 'ready' : undefined}
      onPointerLeave={() => setHovered(null)}
    >
      <a className="home" href="#about">
        Adrian Galus
      </a>
      {sections.map(({ id, label }) => (
        <a
          key={id}
          data-section={id}
          href={`#${id}`}
          aria-current={active === id ? 'location' : undefined}
          onPointerEnter={(event) => event.pointerType === 'mouse' && setHovered(id)}
        >
          {label}
        </a>
      ))}
      {marker && (
        <span
          className="marker"
          style={{ transform: `translateX(${marker.left}px) scaleX(${marker.width})` }}
        />
      )}
    </nav>
  );
};
