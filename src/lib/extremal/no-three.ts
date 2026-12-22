/** No-three-in-line: 2n points on an n×n grid, no 3 collinear. */

export type Point = { r: number; c: number };

export function collinear(a: Point, b: Point, c: Point): boolean {
  return (b.r - a.r) * (c.c - a.c) === (c.r - a.r) * (b.c - a.c);
}

export function collinearTriples(points: Point[], limit = 12): Point[][] {
  const bad: Point[][] = [];
  const n = points.length;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      for (let k = j + 1; k < n; k++) {
        if (collinear(points[i], points[j], points[k])) {
          bad.push([points[i], points[j], points[k]]);
          if (bad.length >= limit) return bad;
        }
      }
    }
  }
  return bad;
}

export function rowColCounts(points: Point[], n: number): {
  rows: number[];
  cols: number[];
} {
  const rows = Array.from({ length: n }, () => 0);
  const cols = Array.from({ length: n }, () => 0);
  for (const p of points) {
    if (p.r >= 0 && p.r < n) rows[p.r]++;
    if (p.c >= 0 && p.c < n) cols[p.c]++;
  }
  return { rows, cols };
}

export type NoThreeResult = {
  ok: boolean;
  n: number;
  points: number;
  triples: Point[][];
  twoPerRow: boolean;
  twoPerCol: boolean;
  errors: string[];
};

export function verifyNoThree(n: number, points: Point[]): NoThreeResult {
  const errors: string[] = [];
  const seen = new Set<string>();
  for (const p of points) {
    if (p.r < 0 || p.r >= n || p.c < 0 || p.c >= n) {
      errors.push(`Point (${p.r},${p.c}) outside the ${n}×${n} grid.`);
    }
    const key = `${p.r},${p.c}`;
    if (seen.has(key)) errors.push(`Duplicate point (${p.r},${p.c}).`);
    seen.add(key);
  }
  const { rows, cols } = rowColCounts(points, n);
  const twoPerRow = rows.every((v) => v === 2);
  const twoPerCol = cols.every((v) => v === 2);
  if (points.length !== 2 * n) {
    errors.push(`Expected ${2 * n} points, got ${points.length}.`);
  }
  if (!twoPerRow) errors.push("Not exactly two points in every row.");
  if (!twoPerCol) errors.push("Not exactly two points in every column.");
  const triples = collinearTriples(points);
  if (triples.length) errors.push(`${triples.length}+ collinear triples.`);
  return {
    ok: errors.length === 0,
    n,
    points: points.length,
    triples,
    twoPerRow,
    twoPerCol,
    errors,
  };
}

export function parsePointsText(text: string, n: number): Point[] {
  const trimmed = text.trim();
  if (trimmed.startsWith("{") || trimmed.startsWith("[")) {
    const data = JSON.parse(trimmed) as { points_xy?: number[][] } | number[][];
    const pairs = Array.isArray(data) ? data : data.points_xy;
    if (!pairs) throw new Error("JSON must be [[r,c],...] or {points_xy: [...]}.");
    return pairs.map(([r, c]) => ({ r, c }));
  }
  const pts: Point[] = [];
  for (const line of trimmed.split(/\n+/)) {
    const t = line.trim();
    if (!t) continue;
    const m = t.match(/(-?\d+)\s*[,\s]\s*(-?\d+)/);
    if (!m) throw new Error(`Cannot parse point: ${t}`);
    pts.push({ r: Number(m[1]), c: Number(m[2]) });
  }
  if (!pts.length) {
    // occupancy grid of n lines
    const lines = trimmed.split(/\n/).filter(Boolean);
    if (lines.length === n) {
      lines.forEach((line, r) => {
        [...line.replace(/\s/g, "")].forEach((ch, c) => {
          if (ch === "1" || ch === "X" || ch === "x" || ch === "●") {
            pts.push({ r, c });
          }
        });
      });
    }
  }
  return pts;
}

/** A classical quadratic construction: (i, 2i mod n) and (i, 2i+1 mod n) — not always valid. */
export function quadraticAttempt(n: number): Point[] {
  const pts: Point[] = [];
  for (let i = 0; i < n; i++) {
    pts.push({ r: i, c: (2 * i) % n });
    pts.push({ r: i, c: (2 * i + 1) % n });
  }
  return pts;
}
