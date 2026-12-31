import { useEffect, useRef } from 'preact/hooks';

const THIN = 300;
const BOLD = 800;

interface Props {
  as: 'h1' | 'h2';
  /** Fixed lines, so letters getting wider never move a word to another line. */
  lines: string[];
}

/** A heading whose letters get bolder the closer the pointer is. It listens on the whole section around it. */
export const LiveHeading = ({ as: Tag, lines }: Props) => {
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const section = heading.current!.closest('section')!;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const letters = [...heading.current!.querySelectorAll<HTMLElement>('[data-letter]')];
    let frame = 0;

    const move = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const boxes = letters.map((letter) => letter.getBoundingClientRect());
        const reach = boxes[0]!.height * 2;
        letters.forEach((letter, i) => {
          const box = boxes[i]!;
          const distance = Math.hypot(
            event.clientX - box.x - box.width / 2,
            event.clientY - box.y - box.height / 2
          );
          const weight = THIN + (BOLD - THIN) * Math.max(0, 1 - distance / reach);
          letter.style.fontWeight = String(Math.round(weight));
        });
      });
    };
    const reset = () => {
      cancelAnimationFrame(frame);
      for (const letter of letters) letter.style.fontWeight = '';
    };

    section.addEventListener('pointermove', move);
    section.addEventListener('pointerleave', reset);
    return () => {
      cancelAnimationFrame(frame);
      section.removeEventListener('pointermove', move);
      section.removeEventListener('pointerleave', reset);
    };
  }, []);

  return (
    <Tag ref={heading} className="live" aria-label={lines.join(' ')}>
      {lines.map((line, row) => (
        <span key={line} className="line" aria-hidden="true">
          {[...line].map((letter, i) => (
            <span
              key={i}
              data-letter
              style={{ animationDelay: `${0.2 + (row * lines[0]!.length + i) * 0.04}s` }}
            >
              {letter}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
};
