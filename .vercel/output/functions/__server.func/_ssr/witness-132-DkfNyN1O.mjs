import { i as __toESM } from "../_runtime.mjs";
import { R as require_react, y as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/witness-132-DkfNyN1O.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function onesCount(matrix) {
	let t = 0;
	for (const row of matrix) for (const v of row) t += v ? 1 : 0;
	return t;
}
function isBinaryMatrix(matrix) {
	if (!matrix.length) return false;
	const n = matrix[0].length;
	for (const row of matrix) {
		if (row.length !== n) return false;
		for (const v of row) if (v !== 0 && v !== 1) return false;
	}
	return true;
}
function combinations(n, k) {
	const out = [];
	const cur = [];
	const rec = (start) => {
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
function kstViolations(matrix, s, t, limit = 8) {
	const m = matrix.length;
	const n = matrix[0]?.length ?? 0;
	const rowSets = combinations(m, s);
	const colSets = combinations(n, t);
	const bad = [];
	for (const rows of rowSets) for (const cols of colSets) {
		let all = true;
		for (const r of rows) {
			for (const c of cols) if (!matrix[r][c]) {
				all = false;
				break;
			}
			if (!all) break;
		}
		if (all) {
			bad.push({
				rows,
				cols
			});
			if (bad.length >= limit) return bad;
		}
	}
	return bad;
}
function verifyZarankiewicz(claim, requireOnes) {
	const errors = [];
	if (!isBinaryMatrix(claim.matrix)) errors.push("Matrix is missing, ragged, or not 0-1.");
	const m = claim.matrix.length;
	const n = claim.matrix[0]?.length ?? 0;
	if (claim.m !== m || claim.n !== n) errors.push(`Declared ${claim.m}×${claim.n} but matrix is ${m}×${n}.`);
	const ones = errors.length ? 0 : onesCount(claim.matrix);
	const violations = errors.length || claim.s < 1 || claim.t < 1 ? [] : kstViolations(claim.matrix, claim.s, claim.t);
	const kstFree = errors.length === 0 && violations.length === 0;
	if (!kstFree && errors.length === 0) errors.push(`Found a K_{${claim.s},${claim.t}} submatrix.`);
	const need = requireOnes ?? claim.ones;
	if (kstFree && ones < need) errors.push(`Ones ${ones} < required ${need}.`);
	return {
		ok: errors.length === 0 && kstFree,
		m,
		n,
		ones,
		kstFree,
		violations,
		errors
	};
}
/** Incremental: would adding (r,c) create a K_{3,3}? Rows as bitmasks. */
function addCreatesK33(rowMask, r, c) {
	const bitc = 1 << c;
	const hits = [];
	for (let i = 0; i < rowMask.length; i++) if (i !== r && rowMask[i] & bitc) hits.push(i);
	const rr = rowMask[r];
	for (let a = 0; a < hits.length; a++) {
		const ra = rowMask[hits[a]];
		for (let b = a + 1; b < hits.length; b++) if (bitCount(rr & ra & rowMask[hits[b]]) >= 2) return true;
	}
	return false;
}
function bitCount(x) {
	x = x >>> 0;
	x = x - (x >>> 1 & 1431655765);
	x = (x & 858993459) + (x >>> 2 & 858993459);
	return (x + (x >>> 4) & 252645135) * 16843009 >>> 24;
}
function masksToMatrix(masks, n) {
	return masks.map((r) => Array.from({ length: n }, (_, j) => r >> j & 1));
}
function greedyFill(masks, n, rng) {
	const m = masks.length;
	const cells = [];
	for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) if ((masks[i] >> j & 1) === 0) cells.push([i, j]);
	for (let i = cells.length - 1; i > 0; i--) {
		const k = Math.floor(rng() * (i + 1));
		const tmp = cells[i];
		cells[i] = cells[k];
		cells[k] = tmp;
	}
	for (const [r, c] of cells) if (!addCreatesK33(masks, r, c)) masks[r] |= 1 << c;
}
function mulberry32(seed) {
	let a = seed >>> 0;
	return () => {
		a = a + 1831565813 >>> 0;
		let t = a;
		t = Math.imul(t ^ t >>> 15, t | 1);
		t ^= t + Math.imul(t ^ t >>> 7, t | 61);
		return ((t ^ t >>> 14) >>> 0) / 4294967296;
	};
}
function runLocalSearch(m, n, steps, seed, onTick) {
	const rng = mulberry32(seed);
	let bestMasks = Array.from({ length: m }, () => 0);
	greedyFill(bestMasks, n, rng);
	let best = bestMasks.reduce((s, r) => s + bitCount(r), 0);
	let current = bestMasks.map((x) => x);
	let curOnes = best;
	let iters = 0;
	const snapshot = () => ({
		ones: curOnes,
		best,
		iters,
		matrix: masksToMatrix(bestMasks, n)
	});
	for (let step = 0; step < steps; step++) {
		const cand = current.map((x) => x);
		const onesCells = [];
		for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) if (cand[i] >> j & 1) onesCells.push([i, j]);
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
		if (oc >= curOnes || rng() < .08) {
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
function parseMatrixText(text) {
	const trimmed = text.trim();
	if (trimmed.startsWith("{") || trimmed.startsWith("[")) {
		const data = JSON.parse(trimmed);
		if (Array.isArray(data)) return data;
		if (data && typeof data === "object" && "matrix" in data) return data.matrix;
	}
	const rows = trimmed.split(/\n+/).map((line) => line.trim()).filter(Boolean).map((line) => line.split(/[\s,]+/).filter(Boolean).map((tok) => {
		if (tok !== "0" && tok !== "1") throw new Error(`Non-binary token: ${tok}`);
		return Number(tok);
	}));
	if (!rows.length) throw new Error("Empty matrix.");
	const n = rows[0].length;
	if (rows.some((r) => r.length !== n)) throw new Error("Ragged rows.");
	return rows;
}
function MatrixGrid({ matrix, highlight }) {
	const [hover, setHover] = (0, import_react.useState)(null);
	const m = matrix.length;
	const n = matrix[0]?.length ?? 0;
	const ones = (0, import_react.useMemo)(() => onesCount(matrix), [matrix]);
	const hRows = new Set(highlight?.rows ?? []);
	const hCols = new Set(highlight?.cols ?? []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-baseline justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					m,
					" × ",
					n
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "tabular-nums text-fg",
					children: [ones, " ones"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-x-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "inline-grid gap-px rounded-md bg-border p-px",
					style: { gridTemplateColumns: `repeat(${n}, minmax(14px, 1fr))` },
					onMouseLeave: () => setHover(null),
					children: matrix.map((row, r) => row.map((bit, c) => {
						const on = bit === 1;
						const marked = hRows.has(r) && hCols.has(c);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": `row ${r} col ${c} ${on ? "one" : "zero"}`,
							onMouseEnter: () => setHover({
								r,
								c
							}),
							className: [
								"aspect-square min-h-[14px] min-w-[14px] rounded-[2px] transition-colors duration-150",
								on ? "bg-fg" : "bg-raised",
								marked ? "ring-1 ring-rule" : ""
							].join(" ")
						}, `${r}-${c}`);
					}))
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-mono text-[11px] tabular-nums text-faint",
				children: hover ? `cell (${hover.r}, ${hover.c}) = ${matrix[hover.r][hover.c]}` : "hover a cell"
			})
		]
	});
}
/** Independent 132-edge K_{3,3}-free 16×17 matrix found by local search, seed 1, 0.468s. */
var WITNESS_132 = {
	m: 16,
	n: 17,
	s: 3,
	t: 3,
	ones: 132,
	matrix: [
		[
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			1,
			1,
			0,
			1,
			1,
			1,
			1,
			1,
			1,
			1
		],
		[
			1,
			1,
			0,
			0,
			1,
			1,
			0,
			0,
			0,
			0,
			1,
			0,
			1,
			0,
			1,
			1,
			0
		],
		[
			1,
			1,
			1,
			1,
			0,
			1,
			0,
			1,
			0,
			0,
			1,
			1,
			0,
			0,
			0,
			0,
			1
		],
		[
			0,
			0,
			0,
			1,
			0,
			1,
			1,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			1,
			1,
			1
		],
		[
			0,
			1,
			1,
			1,
			0,
			1,
			0,
			0,
			1,
			0,
			0,
			0,
			1,
			1,
			1,
			0,
			0
		],
		[
			0,
			1,
			1,
			0,
			0,
			0,
			1,
			0,
			0,
			1,
			1,
			1,
			0,
			1,
			1,
			0,
			0
		],
		[
			0,
			0,
			1,
			0,
			1,
			1,
			0,
			1,
			1,
			1,
			1,
			0,
			0,
			0,
			1,
			0,
			0
		],
		[
			1,
			0,
			0,
			0,
			0,
			1,
			1,
			1,
			0,
			1,
			0,
			0,
			0,
			1,
			1,
			0,
			1
		],
		[
			1,
			1,
			1,
			0,
			0,
			0,
			1,
			1,
			1,
			1,
			0,
			0,
			1,
			0,
			0,
			1,
			0
		],
		[
			1,
			0,
			1,
			1,
			1,
			0,
			1,
			0,
			1,
			0,
			1,
			0,
			0,
			1,
			0,
			1,
			0
		],
		[
			0,
			0,
			1,
			1,
			1,
			0,
			1,
			1,
			0,
			0,
			0,
			1,
			1,
			0,
			1,
			0,
			0
		],
		[
			0,
			0,
			1,
			0,
			1,
			1,
			0,
			0,
			0,
			1,
			0,
			1,
			1,
			1,
			0,
			1,
			1
		],
		[
			0,
			1,
			0,
			0,
			1,
			1,
			1,
			1,
			1,
			0,
			0,
			1,
			0,
			1,
			0,
			0,
			0
		],
		[
			1,
			1,
			0,
			1,
			1,
			0,
			0,
			0,
			1,
			1,
			0,
			1,
			0,
			0,
			1,
			0,
			1
		],
		[
			0,
			1,
			0,
			1,
			1,
			0,
			0,
			1,
			0,
			1,
			1,
			0,
			1,
			1,
			0,
			0,
			0
		],
		[
			0,
			0,
			0,
			1,
			0,
			1,
			1,
			0,
			1,
			1,
			1,
			1,
			1,
			0,
			0,
			0,
			0
		]
	]
};
//#endregion
export { verifyZarankiewicz as a, runLocalSearch as i, WITNESS_132 as n, parseMatrixText as r, MatrixGrid as t };
