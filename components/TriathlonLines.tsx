// Decorative background: a triathlon course drawn as a bundle of parallel lines.
// Swim (small waves), bike (an elevation profile) and run (straight lanes),
// with a short mark at each transition area (T1, T2).

const WIDTH = 1440;
const HEIGHT = 200;
const T1 = 480;
const T2 = 1000;
const LINE_COUNT = 5;
const LINE_GAP = 10;
const BASE_Y = 130;

const SWIM_HALF_WAVE = 20;
const SWIM_AMPLITUDE = 5;

// Bike elevation profile: [x, height above the baseline].
const BIKE_PROFILE: [number, number][] = [
  [T1, 0],
  [540, 14],
  [600, 40],
  [650, 30],
  [720, 62],
  [780, 24],
  [840, 36],
  [910, 8],
  [T2, 0],
];

const round = (value: number) => Math.round(value * 10) / 10;
const point = (x: number, y: number) => `${round(x)} ${round(y)}`;

function swim(y: number) {
  // One quadratic curve, then "T" commands that mirror it into a regular wave.
  let d = `M0 ${y} Q${SWIM_HALF_WAVE / 2} ${y - 2 * SWIM_AMPLITUDE} ${SWIM_HALF_WAVE} ${y}`;
  for (let x = 2 * SWIM_HALF_WAVE; x <= T1; x += SWIM_HALF_WAVE) d += ` T${x} ${y}`;
  return d;
}

function bike(y: number) {
  // Catmull-Rom spline through the profile points, written as cubic Bézier curves.
  const points = BIKE_PROFILE.map(([x, height]) => [x, y - height]);
  let d = "";
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(i - 1, 0)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(i + 2, points.length - 1)];
    const c1 = point(p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6);
    const c2 = point(p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6);
    d += ` C${c1} ${c2} ${point(p2[0], p2[1])}`;
  }
  return d;
}

const lines = Array.from({ length: LINE_COUNT }, (_, i) => {
  const y = BASE_Y + i * LINE_GAP;
  return `${swim(y)}${bike(y)} L${WIDTH} ${y}`;
});

const gateTop = BASE_Y - 14;
const gateBottom = BASE_Y + (LINE_COUNT - 1) * LINE_GAP + 14;

type TriathlonLinesProps = {
  /** Positioning, size and line color (the lines use currentColor). */
  className?: string;
  /** Color of the two transition marks. */
  gateClassName?: string;
};

export default function TriathlonLines({ className, gateClassName }: TriathlonLinesProps) {
  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="xMidYMax slice"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <g stroke="currentColor" strokeWidth="1">
        {lines.map((d) => (
          <path key={d} d={d} vectorEffect="non-scaling-stroke" />
        ))}
      </g>
      <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={gateClassName}>
        {[T1, T2].map((x) => (
          <line key={x} x1={x} y1={gateTop} x2={x} y2={gateBottom} vectorEffect="non-scaling-stroke" />
        ))}
      </g>
    </svg>
  );
}
