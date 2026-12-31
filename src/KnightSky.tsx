/** A chess knight drawn as a constellation: [x, y, star radius], in outline order. */
const outline = [
  [185, 25, 5], [172, 92, 3], [140, 150, 3], [95, 215, 3], [60, 265, 5], [85, 305, 3], [130, 290, 3],
  [190, 265, 4], [165, 330, 3], [130, 395, 3], [105, 440, 5], [325, 440, 5], [320, 350, 3], [310, 250, 4],
  [285, 160, 3], [250, 100, 4], [212, 78, 3],
] as const;

const background = [
  [30, 60, 1.5], [90, 110, 1], [20, 170, 1], [120, 30, 1], [300, 30, 1.5], [370, 90, 1], [350, 190, 1.5],
  [385, 290, 1], [20, 360, 1.5], [60, 420, 1], [370, 400, 1], [235, 200, 1], [245, 330, 1.5], [210, 390, 1],
  [270, 290, 1], [160, 60, 1],
] as const;

const line = `M${outline.map(([x, y]) => `${x} ${y}`).join('L')}Z`;

export const KnightSky = () => (
  <svg className="sky" viewBox="0 0 400 470" aria-hidden="true">
    {background.map(([x, y, r]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} opacity=".6" />)}
    <path d={line} pathLength="1" />
    {outline.map(([x, y, r], i) => (
      <circle key={`${x}-${y}`} className="star" cx={x} cy={y} r={r} style={{ animationDelay: `${i * 0.12}s` }} />
    ))}
    <circle className="eye" cx="178" cy="165" r="5" />
  </svg>
);
