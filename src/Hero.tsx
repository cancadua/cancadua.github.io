import { useEffect, useRef } from 'react';
import { email, skills } from './content';

const THIN = 300;
const BOLD = 800;

// Fixed lines, so letters getting wider never move a word to another line.
const greeting = ['Hello, my', 'name is Adrian.'];

export const Hero = () => {
  const hero = useRef<HTMLElement>(null);

  // Letters get bolder the closer the pointer is.
  useEffect(() => {
    const element = hero.current!;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const letters = [...element.querySelectorAll<HTMLElement>('[data-letter]')];
    let frame = 0;

    const move = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const boxes = letters.map((letter) => letter.getBoundingClientRect());
        const reach = boxes[0]!.height * 2;
        letters.forEach((letter, i) => {
          const box = boxes[i]!;
          const distance = Math.hypot(event.clientX - box.x - box.width / 2, event.clientY - box.y - box.height / 2);
          const weight = THIN + (BOLD - THIN) * Math.max(0, 1 - distance / reach);
          letter.style.fontWeight = String(Math.round(weight));
        });
      });
    };
    const reset = () => {
      cancelAnimationFrame(frame);
      letters.forEach((letter) => (letter.style.fontWeight = ''));
    };

    element.addEventListener('pointermove', move);
    element.addEventListener('pointerleave', reset);
    return () => {
      cancelAnimationFrame(frame);
      element.removeEventListener('pointermove', move);
      element.removeEventListener('pointerleave', reset);
    };
  }, []);

  return (
    <section id="about" className="hero" ref={hero}>
      <div className="intro">
        <h1 aria-label={greeting.join(' ')}>
          {greeting.map((line, row) => (
            <span key={line} className="line" aria-hidden="true">
              {[...line].map((letter, i) => (
                <span key={i} data-letter style={{ animationDelay: `${0.2 + (row * greeting[0]!.length + i) * 0.04}s` }}>
                  {letter}
                </span>
              ))}
            </span>
          ))}
        </h1>
        <p className="role">Frontend engineer in Kraków</p>
        <p>
          For more than three years I’ve built enterprise ERP systems, mostly in Angular. After hours I build the
          backend too.
        </p>
        <div className="actions">
          <a className="solid" href="#projects">See my work</a>
          <a href={`mailto:${email}`}>Email me</a>
        </div>
      </div>
      <dl>
        {skills.map((skill) => (
          <div key={skill.title}>
            <dt>{skill.title}</dt>
            <dd>{skill.items}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
};
