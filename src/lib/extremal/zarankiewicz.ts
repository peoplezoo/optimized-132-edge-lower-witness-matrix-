/** K_{s,t}-free bipartite maximizer helpers. Independent of any solver. */

export type BitMatrix = number[][];

export type ZarankiewiczClaim = {
  m: number;
  n: number;
  s: number;
  t: number;
  ones: number;
  matrix: BitMatrix;
};

export type VerifyResult = {
  ok: boolean;
  m: number;
  n: number;
  ones: number;
  kstFree: boolean;
  violations: { rows: number[]; cols: number[] }[];
  errors: string[];
};

export function onesCount(matrix: BitMatrix): number {
  let t = 0;
  for (const row of matrix) for (const v of row) t += v ? 1 : 0;
  return t;
}

export function isBinaryMatrix(matrix: BitMatrix): boolean {
  if (!matrix.length) return false;
  const n = matrix[0].length;
  for (const row of matrix) {
    if (row.length !== n) return false;
    for (const v of row) if (v !== 0 && v !== 1) return false;
  }
  return true;
}

function combinations(n: number, k: number): number[][] {
  const out: number[][] = [];
  const cur: number[] = [];
  const rec = (start: number) => {
    if (cur.length === k) {
      out.push(cur.slice());
      return;
    }
    for (let i = start; i < n; i++) {
      cur.push(i);
      rec(i + 1);
      cur.pop();
    }
  };
  rec(0);
  return out;
}

export function kstViolations(
  matrix: BitMatrix,
  s: number,
  t: number,
  limit = 8,
): { rows: number[]; cols: number[] }[] {
  const m = matrix.length;
  const n = matrix[0]?.length ?? 0;
  const rowSets = combinations(m, s);
  const colSets = combinations(n, t);
  const bad: { rows: number[]; cols: number[] }[] = [];
  for (const rows of rowSets) {
    for (const cols of colSets) {
      let all = true;
      for (const r of rows) {
        for (const c of cols) {
          if (!matrix[r][c]) {
            all = false;
            break;
          }
        }
        if (!all) break;
      }
      if (all) {
        bad.push({ rows, cols });
        if (bad.length >= limit) return bad;
      }
    }
  }
  return bad;
}

export function verifyZarankiewicz(
  claim: ZarankiewiczClaim,
  requireOnes?: number,
): VerifyResult {
  const errors: string[] = [];
  if (!isBinaryMatrix(claim.matrix)) {
    errors.push("Matrix is missing, ragged, or not 0-1.");
  }
  const m = claim.matrix.length;
  const n = claim.matrix[0]?.length ?? 0;
  if (claim.m !== m || claim.n !== n) {
    errors.push(`Declared ${claim.m}×${claim.n} but matrix is ${m}×${n}.`);
  }
  const ones = errors.length ? 0 : onesCount(claim.matrix);
  const violations =
    errors.length || claim.s < 1 || claim.t < 1
      ? []
      : kstViolations(claim.matrix, claim.s, claim.t);
  const kstFree = errors.length === 0 && violations.length === 0;
  if (!kstFree && errors.length === 0) {
    errors.push(`Found a K_{${claim.s},${claim.t}} submatrix.`);
  }
  const need = requireOnes ?? claim.ones;
  if (kstFree && ones < need) {
    errors.push(`Ones ${ones} < required ${need}.`);
  }
  return {
    ok: errors.length === 0 && kstFree,
    m,
    n,
    ones,
    kstFree,
    violations,
    errors,
  };
}

/** Incremental: would adding (r,c) create a K_{3,3}? Rows as bitmasks. */
export function addCreatesK33(rowMask: number[], r: number, c: number): boolean {
  const bitc = 1 << c;
  const hits: number[] = [];
  for (let i = 0; i < rowMask.length; i++) {
    if (i !== r && rowMask[i] & bitc) hits.push(i);
  }
  const rr = rowMask[r];
  for (let a = 0; a < hits.length; a++) {
    const ra = rowMask[hits[a]];
    for (let b = a + 1; b < hits.length; b++) {
      const common = rr & ra & rowMask[hits[b]];
      if (bitCount(common) >= 2) return true;
    }
  }
  return false;
}

export function bitCount(x: number): number {
  x = x >>> 0;
  x = x - ((x >>> 1) & 0x55555555);
  x = (x & 0x33333333) + ((x >>> 2) & 0x33333333);
  return (((x + (x >>> 4)) & 0x0f0f0f0f) * 0x01010101) >>> 24;
}

export function matrixToMasks(matrix: BitMatrix): number[] {
  return matrix.map((row) => {
    let m = 0;
    for (let j = 0; j < row.length; j++) if (row[j]) m |= 1 << j;
    return m;
  });
}

export function masksToMatrix(masks: number[], n: number): BitMatrix {
  return masks.map((r) => Array.from({ length: n }, (_, j) => ((r >> j) & 1) as 0 | 1));
}

export function greedyFill(masks: number[], n: number, rng: () => number): void {
  const m = masks.length;
  const cells: [number, number][] = [];
  for (let i = 0; i < m; i++)
    for (let j = 0; j < n; j++) if (((masks[i] >> j) & 1) === 0) cells.push([i, j]);
  for (let i = cells.length - 1; i > 0; i--) {
    const k = Math.floor(rng() * (i + 1));
    const tmp = cells[i];
    cells[i] = cells[k];
    cells[k] = tmp;
  }
  for (const [r, c] of cells) {
    if (!addCreatesK33(masks, r, c)) masks[r] |= 1 << c;
  }
}

export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export type SearchTick = {
  ones: number;
  best: number;
  iters: number;
  matrix: BitMatrix;
};

export function runLocalSearch(
  m: number,
  n: number,
  steps: number,
  seed: number,
  onTick?: (t: SearchTick) => void,
): SearchTick {
  const rng = mulberry32(seed);
  let bestMasks = Array.from({ length: m }, () => 0);
  greedyFill(bestMasks, n, rng);
  let best = bestMasks.reduce((s, r) => s + bitCount(r), 0);
  let current = bestMasks.map((x) => x);
  let curOnes = best;
  let iters = 0;

  const snapshot = (): SearchTick => ({
    ones: curOnes,
    best,
    iters,
    matrix: masksToMatrix(bestMasks, n),
  });

  for (let step = 0; step < steps; step++) {
    const cand = current.map((x) => x);
    const onesCells: [number, number][] = [];
    for (let i = 0; i < m; i++)
      for (let j = 0; j < n; j++) if ((cand[i] >> j) & 1) onesCells.push([i, j]);
    const drops = 2 + Math.floor(rng() * 8);
    for (let d = 0; d < Math.min(drops, onesCells.length); d++) {
      const k = Math.floor(rng() * onesCells.length);
      const [i, j] = onesCells[k];
      cand[i] &= ~(1 << j);
      onesCells[k] = onesCells[onesCells.length - 1];
      onesCells.pop();
    }
    greedyFill(cand, n, rng);
    const oc = cand.reduce((s, r) => s + bitCount(r), 0);
    iters++;
    if (oc >= curOnes || rng() < 0.08) {
      current = cand;
      curOnes = oc;
      if (oc > best) {
        best = oc;
        bestMasks = cand.map((x) => x);
        onTick?.(snapshot());
      }
    }
  }
  return snapshot();
}

export function parseMatrixText(text: string): BitMatrix {
  const trimmed = text.trim();
  if (trimmed.startsWith("{") || trimmed.startsWith("[")) {
    const data = JSON.parse(trimmed) as ZarankiewiczClaim | BitMatrix;
    if (Array.isArray(data)) return data;
    if (data && typeof data === "object" && "matrix" in data) return data.matrix;
  }
  const rows = trimmed
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) =>
      line
        .split(/[\s,]+/)
        .filter(Boolean)
        .map((tok) => {
          if (tok !== "0" && tok !== "1") throw new Error(`Non-binary token: ${tok}`);
          return Number(tok) as 0 | 1;
        }),
    );
  if (!rows.length) throw new Error("Empty matrix.");
  const n = rows[0].length;
  if (rows.some((r) => r.length !== n)) throw new Error("Ragged rows.");
  return rows;
}
