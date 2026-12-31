import { useEffect, useRef } from 'preact/hooks';

const COLORS = ['255, 255, 255', '255, 255, 255', '143, 214, 222', '242, 196, 132'];
const MAX_STREAK = 130;

const mod = (value: number, size: number) => ((value % size) + size) % size;

/** Space behind the page: stars that stretch into vertical lines while scrolling, and two nebula glows. */
export const Backdrop = () => {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const element = canvas.current!;
    const context = element.getContext('2d');
    if (!context) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let frame = 0;
    let stars: { x: number; y: number; depth: number; color: string; phase: number }[] = [];
    let scroll = window.scrollY;
    let speed = 0;
    const shift = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const draw = (time: number) => {
      context.clearRect(0, 0, width, height);
      speed += (window.scrollY - scroll - speed) * 0.2;
      scroll = window.scrollY;
      shift.x += (shift.targetX - shift.x) * 0.05;
      shift.y += (shift.targetY - shift.y) * 0.05;

      for (const { x, y, depth, color, phase } of stars) {
        const px = mod(x - shift.x * depth, width);
        const py = mod(y - scroll * depth * 0.3 - shift.y * depth, height);
        const streak = Math.min(Math.abs(speed) * depth * 1.6, MAX_STREAK);
        const twinkle = 0.75 + 0.25 * Math.sin(time * 0.0012 + phase);
        context.strokeStyle = `rgba(${color}, ${(0.2 + depth * 0.65) * twinkle})`;
        context.lineWidth = 0.7 + depth * 1.3;
        context.beginPath();
        context.moveTo(px, py - streak / 2);
        context.lineTo(px, py + streak / 2 + 0.01);
        context.stroke();
      }
      if (!still) frame = requestAnimationFrame(draw);
    };

    const resize = () => {
      const scale = Math.min(devicePixelRatio, 2);
      const newWidth = element.clientWidth;
      const newHeight = element.clientHeight;
      // Phones resize the page when the address bar hides. Keep the same stars then.
      if (newWidth !== width) {
        stars = Array.from({ length: Math.round((newWidth * newHeight) / 6500) }, (_, i) => ({
          x: Math.random() * newWidth,
          y: Math.random() * newHeight,
          depth: Math.random() ** 2.2,
          color: COLORS[i % COLORS.length]!,
          phase: Math.random() * 7,
        }));
      }
      width = newWidth;
      height = newHeight;
      element.width = width * scale;
      element.height = height * scale;
      context.setTransform(scale, 0, 0, scale, 0, 0);
      context.lineCap = 'round';
      if (still) draw(0);
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      shift.targetX = (event.clientX / width - 0.5) * 50;
      shift.targetY = (event.clientY / height - 0.5) * 50;
    };

    resize();
    if (!still) {
      frame = requestAnimationFrame(draw);
      window.addEventListener('pointermove', move);
    }
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div className="backdrop" aria-hidden="true">
      <div className="glow teal" />
      <div className="glow gold" />
      <canvas ref={canvas} />
    </div>
  );
};
