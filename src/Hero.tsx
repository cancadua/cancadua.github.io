import { useEffect, useRef } from 'react';
import { email } from './content';

const THIN = 200;
const BOLD = 900;

const Letters = ({ text, from }: { text: string; from: number }) => (
  <span className="word" aria-hidden="true">
    {[...text].map((letter, i) => (
      <span key={i} data-letter style={{ animationDelay: `${0.3 + (from + i) * 0.07}s` }}>{letter}</span>
    ))}
  </span>
);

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
        const reach = boxes[0]!.height * 1.5;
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
      <h1 aria-label="Adrian Galus">
        <Letters text="Adrian" from={0} />
        <Letters text="Galus" from={6} />
      </h1>
      <div className="intro">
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
    </section>
  );
};
