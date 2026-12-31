import { useEffect, useState } from 'react';

const sections = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export const Nav = () => {
  const [active, setActive] = useState('about');

  useEffect(() => {
    const update = () => {
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const passed = sections.filter(
        ({ id }) => document.getElementById(id)!.getBoundingClientRect().top <= window.innerHeight * 0.4
      );
      setActive((atEnd ? sections.at(-1) : passed.at(-1) ?? sections[0])!.id);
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
    <nav aria-label="Main">
      <a className={`home${active === 'about' ? '' : ' shown'}`} href="#about" tabIndex={active === 'about' ? -1 : 0}>Adrian Galus</a>
      {sections.map(({ id, label }) => (
        <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}>{label}</a>
      ))}
    </nav>
  );
};
