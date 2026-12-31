import { useState } from 'react';
import { KNIGHT_PATH } from './knight';

const SIZE = 5;
const TOTAL = SIZE * SIZE;
const START = TOTAL - SIZE; // a1, the bottom-left corner
const squares = Array.from({ length: TOTAL }, (_, i) => i);

const nameOf = (i: number) => `${'abcde'[i % SIZE]}${SIZE - Math.floor(i / SIZE)}`;

const isKnightMove = (a: number, b: number) => {
  const dx = Math.abs((a % SIZE) - (b % SIZE));
  const dy = Math.abs(Math.floor(a / SIZE) - Math.floor(b / SIZE));
  return dx * dy === 2;
};

export const KnightsTour = () => {
  const [path, setPath] = useState([START]);
  const current = path[path.length - 1]!;
  const canMove = (i: number) => !path.includes(i) && isKnightMove(current, i);

  const status =
    path.length === TOTAL
      ? 'Solved. Every square visited exactly once.'
      : squares.some(canMove)
        ? `${path.length} of ${TOTAL} squares visited`
        : `Stuck after ${path.length} squares. Undo a few moves and try another way.`;

  return (
    <div className="tour">
      <div className="board" role="group" aria-label="Knight’s tour board, 5 by 5">
        {squares.map((i) => {
          const step = path.indexOf(i);
          const open = canMove(i);
          const here = i === current;
          const state = here ? 'knight is here' : step >= 0 ? `visited, move ${step + 1}` : open ? 'available' : 'out of reach';
          return (
            <button
              key={i}
              type="button"
              className={`square${i % 2 ? ' light' : ''}${step >= 0 ? ' visited' : ''}${open ? ' open' : ''}`}
              aria-label={`${nameOf(i)}, ${state}`}
              aria-disabled={!open}
              onClick={() => open && setPath([...path, i])}
            >
              {here ? (
                <svg viewBox="0 10 200 250" aria-hidden="true"><path d={KNIGHT_PATH} /></svg>
              ) : step >= 0 ? step + 1 : null}
            </button>
          );
        })}
      </div>
      <p className="status" role="status">{status}</p>
      <div className="actions">
        <button type="button" className="button" disabled={path.length === 1} onClick={() => setPath(path.slice(0, -1))}>Undo</button>
        <button type="button" className="button" disabled={path.length === 1} onClick={() => setPath([START])}>Start over</button>
      </div>
    </div>
  );
};
