import { useState } from 'react';

const KNIGHT_PATH =
  'M62 250 C60 205 78 178 100 150 C84 158 66 160 54 172 C46 182 30 184 20 172 C10 160 12 146 24 134 C40 116 44 96 56 78 C62 66 74 58 84 54 L86 22 L108 46 C150 56 178 98 182 150 C185 190 180 222 178 250 Z';

const SIZE = 5;
const TOTAL = SIZE * SIZE;
const START = TOTAL - SIZE; // a1, the bottom-left corner
const squares = Array.from({ length: TOTAL }, (_, i) => i);

const column = (i: number) => i % SIZE;
const row = (i: number) => Math.floor(i / SIZE);
const nameOf = (i: number) => `${'abcde'[column(i)]}${SIZE - row(i)}`;
const isKnightMove = (a: number, b: number) =>
  Math.abs(column(a) - column(b)) * Math.abs(row(a) - row(b)) === 2;

export const KnightsTour = () => {
  const [path, setPath] = useState([START]);
  const current = path[path.length - 1]!;
  const solved = path.length === TOTAL;
  const canMove = (i: number) => !path.includes(i) && isKnightMove(current, i);
  const atStart = path.length === 1;

  const status = solved
    ? 'Solved. You visited every square exactly once.'
    : squares.some(canMove)
      ? `${path.length} of ${TOTAL} squares visited`
      : `Stuck after ${path.length} squares. Undo a few moves and try another way.`;

  const describe = (i: number) => {
    if (i === current) return 'knight is here';
    if (path.includes(i)) return `visited, move ${path.indexOf(i) + 1}`;
    return canMove(i) ? 'legal move' : 'out of reach';
  };

  return (
    <div className="tour">
      <div className={`board${solved ? ' solved' : ''}`} role="group" aria-label="Knight’s tour board, 5 by 5">
        {squares.map((i) => {
          const open = canMove(i);
          return (
            <button
              key={i}
              type="button"
              className={`square${i % 2 ? ' light' : ''}${path.includes(i) ? ' visited' : ''}${open ? ' legal' : ''}`}
              aria-label={`${nameOf(i)}, ${describe(i)}`}
              aria-disabled={!open}
              tabIndex={open || i === current ? 0 : -1}
              onClick={() => open && setPath([...path, i])}
            />
          );
        })}
        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} aria-hidden="true">
          <polyline points={path.map((i) => `${column(i) + 0.5},${row(i) + 0.5}`).join(' ')} />
          {path.map((i) => <circle key={i} cx={column(i) + 0.5} cy={row(i) + 0.5} r=".07" />)}
          <path
            d={KNIGHT_PATH}
            transform={`translate(${column(current) + 0.19} ${row(current) + 0.09}) scale(.003)`}
          />
        </svg>
      </div>
      <p role="status">{status}</p>
      <div className="actions">
        <button type="button" disabled={atStart} onClick={() => setPath(path.slice(0, -1))}>Undo</button>
        <button type="button" disabled={atStart} onClick={() => setPath([START])}>Start over</button>
      </div>
    </div>
  );
};
