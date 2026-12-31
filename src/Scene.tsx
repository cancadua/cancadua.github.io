import { KNIGHT_PATH } from './knight';

const HORIZON = 610;
const VANISH_X = 1000;
const TILE = 230;

/** Chessboard floor in one-point perspective: depth 1 is the bottom edge, larger is further away. */
const floor = (() => {
  const depths = [0.9, 1.2, 1.6, 2.2, 3.1, 4.6, 7.5];
  const y = (z: number) => HORIZON + 290 / z;
  const x = (col: number, z: number) => VANISH_X + (col * TILE) / z;
  let d = '';
  for (let row = 0; row < depths.length - 1; row++) {
    const near = depths[row]!;
    const far = depths[row + 1]!;
    const reach = Math.ceil((VANISH_X * far) / TILE) + 1;
    for (let col = -reach; col <= reach; col++) {
      if ((col + row) % 2 !== 0) continue;
      const points = [[col, near], [col + 1, near], [col + 1, far], [col, far]] as const;
      d += `M${points.map(([c, z]) => `${x(c, z).toFixed(1)} ${y(z).toFixed(1)}`).join('L')}Z`;
    }
  }
  return d;
})();

const stars = [
  [660, 70, 3], [760, 190, 2], [820, 60, 2], [1330, 80, 3], [1390, 230, 2],
  [600, 330, 2], [1290, 480, 2], [560, 170, 2], [1180, 40, 2], [690, 440, 3],
] as const;

export const Scene = () => (
  <svg className="scene" viewBox="0 0 1440 900" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset=".1" stopColor="#f39a7d" />
        <stop offset=".72" stopColor="#fbc9a8" />
      </linearGradient>
      <linearGradient id="planet" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#fff1e2" />
        <stop offset="1" stopColor="#f7bfa6" />
      </linearGradient>
      <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#a63a4b" />
        <stop offset="1" stopColor="#5c1a30" />
      </linearGradient>
      <clipPath id="disc"><circle cx="1040" cy="320" r="205" /></clipPath>
      <clipPath id="knight"><path d={KNIGHT_PATH} /></clipPath>
      <clipPath id="front"><path d="M600 334L1480 206V700H600Z" /></clipPath>
    </defs>

    <rect width="1440" height="900" fill="url(#sky)" />
    {stars.map(([cx, cy, r]) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} fill="#fff6ec" />)}
    <circle cx="1345" cy="160" r="34" fill="#fff1e2" />
    <path d="M1357 128a34 34 0 0 1-24 64a40 40 0 0 0 24-64" fill="#e98468" />

    {/* The ring passes behind the planet, then the lower half is drawn again in front. */}
    <g fill="none" transform="rotate(-14 1040 320)">
      <ellipse cx="1040" cy="320" rx="318" ry="62" stroke="#c54a50" strokeWidth="20" />
      <ellipse cx="1040" cy="320" rx="284" ry="50" stroke="#ffe3cf" strokeWidth="8" />
    </g>
    <circle cx="1040" cy="320" r="205" fill="url(#planet)" />
    <g clipPath="url(#disc)">
      <path d="M820 250C930 205 1090 235 1260 160V205C1100 270 950 245 820 292Z" fill="#f3a88c" opacity=".55" />
      <path d="M820 400C960 350 1100 390 1260 315V345C1110 425 960 392 820 440Z" fill="#e98468" opacity=".45" />
      <path d="M1120 60C1240 240 1190 440 990 540H1280V60Z" fill="#d9655c" opacity=".5" />
    </g>
    <g clipPath="url(#front)">
      <g fill="none" transform="rotate(-14 1040 320)">
        <path d="M722 320A318 62 0 0 0 1358 320" stroke="#c54a50" strokeWidth="20" />
        <path d="M756 320A284 50 0 0 0 1324 320" stroke="#ffe3cf" strokeWidth="8" />
      </g>
    </g>

    <path d="M0 590C130 520 240 560 360 530S600 470 740 545S1010 590 1140 530S1350 500 1440 540V700H0Z" fill="#e47a68" />
    {/* A castle of rooks on the far ridge */}
    <g transform="translate(640 392)">
      <path d="M0 210V60H-6V34H6V44H18V34H30V44H42V34H54V60H48V84H82V20H74V-10H88V2H102V-10H116V2H130V-10H144V20H136V96H166V72H160V50H172V58H182V50H194V58H204V50H216V72H210V210Z" fill="#a63a4b" />
      <path d="M118 20H136V210H118ZM36 60H48V210H36ZM196 72H210V210H196Z" fill="#7a2438" />
      <path d="M100 46a7 7 0 0 1 14 0V64H100ZM16 80a6 6 0 0 1 12 0V96H16ZM180 92a5 5 0 0 1 10 0V106H180Z" fill="#ffe3cf" />
    </g>
    <path d="M0 610C190 560 330 640 520 590S820 540 960 600S1270 560 1440 596V720H0Z" fill="#c54a50" />

    <rect y={HORIZON} width="1440" height="290" fill="url(#floor)" />
    <path d={floor} fill="#f7bfa6" />

    <path d="M1060 836L1420 866L1440 846L1190 800Z" fill="#24101b" opacity=".45" />
    <g transform="translate(930 432) scale(1.45)">
      <path d={KNIGHT_PATH} fill="#3b1526" />
      <g clipPath="url(#knight)">
        <path d="M108 40C170 90 150 180 130 256H200V40Z" fill="#24101b" />
        <path d="M104 44C146 62 168 104 172 150" fill="none" stroke="#7a2438" strokeWidth="7" strokeDasharray="13 7" />
        <path d="M84 22V56C70 62 62 70 56 80C44 98 40 118 24 136" fill="none" stroke="#9fe3ea" strokeWidth="6" />
      </g>
      <circle cx="80" cy="92" r="6" fill="#9fe3ea" />
      <path d="M24 162l12-5" stroke="#9fe3ea" strokeWidth="4" strokeLinecap="round" />
      <path d="M50 246H190L200 268H40Z" fill="#3b1526" />
      <path d="M34 268H206V286Q120 298 34 286Z" fill="#24101b" />
      <path d="M50 246H120L118 268H40Z" fill="#7a2438" />
    </g>
  </svg>
);
