type Point = [number, number];

interface Glyph {
  width: number;
  /** One continuous stroke that enters and leaves on the baseline (y=80), so letters sit on a shared trace. */
  points: Point[];
}

// Letter geometry on a grid: cap/ascender top y=0, x-height top y=30, baseline y=80.
const E: Glyph = {
  width: 44,
  points: [[0, 80], [0, 30], [44, 30], [44, 55], [0, 55], [0, 80], [44, 80]],
};

const GLYPHS: Glyph[] = [
  { width: 56, points: [[0, 80], [28, 80], [0, 0], [28, 80], [56, 0], [28, 80], [56, 80]] }, // V
  E, // e
  { width: 30, points: [[0, 80], [0, 30], [30, 30], [0, 30], [0, 80], [30, 80]] }, // r
  E, // e
  { width: 44, points: [[0, 80], [0, 30], [44, 30], [44, 42], [44, 30], [0, 30], [0, 80], [44, 80], [44, 68], [44, 80]] }, // c
  { width: 44, points: [[0, 80], [0, 30], [44, 30], [44, 80], [0, 80], [44, 80]] }, // o
  { width: 44, points: [[0, 80], [44, 80], [44, 0], [44, 30], [0, 30], [0, 80], [44, 80]] }, // d
  E, // e
];

const GAP = 34;
const TOP = 40;
const LEAD_X = 12;
const FIRST_X = 76;
const TAIL = 60;
const VIEW_HEIGHT = 160;

function build() {
  const points: Point[] = [[LEAD_X, TOP + 80]];
  let x = FIRST_X;

  for (const glyph of GLYPHS) {
    const placed = glyph.points.map(([px, py]): Point => [x + px, TOP + py]);
    points.push(...placed);
    x += glyph.width + GAP;
  }

  const [lastX, lastY] = points[points.length - 1];
  points.push([lastX + TAIL, lastY]);

  return {
    d: 'M' + points.map(([px, py]) => `${px} ${py}`).join(' L'),
    viewBox: `0 0 ${lastX + TAIL + LEAD_X} ${VIEW_HEIGHT}`,
    start: points[0],
    end: points[points.length - 1],
  };
}

/** A single circuit trace that spells "Verecode". */
export const circuit = build();
