import { i as __toESM } from "../_runtime.mjs";
import { R as require_react, y as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Shell } from "./shell-B6Z67-Cp.mjs";
import { n as NO_THREE_STATUS } from "./campaign-D_FLADSc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/grid-DRRYHG94.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function collinear(a, b, c) {
	return (b.r - a.r) * (c.c - a.c) === (c.r - a.r) * (b.c - a.c);
}
function collinearTriples(points, limit = 12) {
	const bad = [];
	const n = points.length;
	for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) for (let k = j + 1; k < n; k++) if (collinear(points[i], points[j], points[k])) {
		bad.push([
			points[i],
			points[j],
			points[k]
		]);
		if (bad.length >= limit) return bad;
	}
	return bad;
}
function rowColCounts(points, n) {
	const rows = Array.from({ length: n }, () => 0);
	const cols = Array.from({ length: n }, () => 0);
	for (const p of points) {
		if (p.r >= 0 && p.r < n) rows[p.r]++;
		if (p.c >= 0 && p.c < n) cols[p.c]++;
	}
	return {
		rows,
		cols
	};
}
function verifyNoThree(n, points) {
	const errors = [];
	const seen = /* @__PURE__ */ new Set();
	for (const p of points) {
		if (p.r < 0 || p.r >= n || p.c < 0 || p.c >= n) errors.push(`Point (${p.r},${p.c}) outside the ${n}×${n} grid.`);
		const key = `${p.r},${p.c}`;
		if (seen.has(key)) errors.push(`Duplicate point (${p.r},${p.c}).`);
		seen.add(key);
	}
	const { rows, cols } = rowColCounts(points, n);
	const twoPerRow = rows.every((v) => v === 2);
	const twoPerCol = cols.every((v) => v === 2);
	if (points.length !== 2 * n) errors.push(`Expected ${2 * n} points, got ${points.length}.`);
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
		errors
	};
}
function parsePointsText(text, n) {
	const trimmed = text.trim();
	if (trimmed.startsWith("{") || trimmed.startsWith("[")) {
		const data = JSON.parse(trimmed);
		const pairs = Array.isArray(data) ? data : data.points_xy;
		if (!pairs) throw new Error("JSON must be [[r,c],...] or {points_xy: [...]}.");
		return pairs.map(([r, c]) => ({
			r,
			c
		}));
	}
	const pts = [];
	for (const line of trimmed.split(/\n+/)) {
		const t = line.trim();
		if (!t) continue;
		const m = t.match(/(-?\d+)\s*[,\s]\s*(-?\d+)/);
		if (!m) throw new Error(`Cannot parse point: ${t}`);
		pts.push({
			r: Number(m[1]),
			c: Number(m[2])
		});
	}
	if (!pts.length) {
		const lines = trimmed.split(/\n/).filter(Boolean);
		if (lines.length === n) lines.forEach((line, r) => {
			[...line.replace(/\s/g, "")].forEach((ch, c) => {
				if (ch === "1" || ch === "X" || ch === "x" || ch === "●") pts.push({
					r,
					c
				});
			});
		});
	}
	return pts;
}
/** A classical quadratic construction: (i, 2i mod n) and (i, 2i+1 mod n) — not always valid. */
function quadraticAttempt(n) {
	const pts = [];
	for (let i = 0; i < n; i++) {
		pts.push({
			r: i,
			c: 2 * i % n
		});
		pts.push({
			r: i,
			c: (2 * i + 1) % n
		});
	}
	return pts;
}
function GridPage() {
	const [n, setN] = (0, import_react.useState)(10);
	const [text, setText] = (0, import_react.useState)(() => JSON.stringify(quadraticAttempt(10).map((p) => [p.r, p.c]), null, 0));
	const parsed = (0, import_react.useMemo)(() => {
		try {
			return {
				points: parsePointsText(text, n),
				error: null
			};
		} catch (err) {
			return {
				points: [],
				error: err.message
			};
		}
	}, [text, n]);
	const result = (0, import_react.useMemo)(() => parsed.error ? null : verifyNoThree(n, parsed.points), [n, parsed]);
	const occupied = (0, import_react.useMemo)(() => {
		return new Set(parsed.points.map((p) => `${p.r},${p.c}`));
	}, [parsed.points]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-mono text-[11px] uppercase tracking-[0.22em] text-rule",
				children: "Second campaign"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-4 font-serif text-4xl font-semibold tracking-tight",
				children: "No-three-in-line"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 max-w-2xl text-[17px] leading-relaxed text-muted",
				children: [
					"Place 2n points on an n×n grid with no three collinear, including diagonal and arbitrary slopes. The pigeonhole bound 2n is tight for every n ≤ 76 except the smallest open order, n = ",
					NO_THREE_STATUS.smallestOpen,
					"."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 rounded-md bg-surface p-5 shadow-[0_0_0_1px_rgba(235,230,220,0.08)]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-mono text-[11px] uppercase tracking-[0.16em] text-faint",
					children: "Status · Flammenkamp catalogue, Aug 2026"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 text-[15px] leading-relaxed text-muted",
					children: [NO_THREE_STATUS.note, " This lab has not produced a 2n construction for n = 75. A SAT/local-search attack is in the research tree; a solution would be immediately citable."]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-end gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex flex-col gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono text-[11px] uppercase tracking-[0.14em] text-faint",
								children: "n"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "number",
								min: 2,
								max: 40,
								value: n,
								onChange: (e) => {
									const v = Math.max(2, Math.min(40, Number(e.target.value) || 2));
									setN(v);
									setText(JSON.stringify(quadraticAttempt(v).map((p) => [p.r, p.c]), null, 0));
								},
								className: "min-h-11 w-24 rounded-sm bg-raised px-3 font-mono text-sm shadow-[0_0_0_1px_rgba(235,230,220,0.12)] outline-none"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setText(JSON.stringify(quadraticAttempt(n).map((p) => [p.r, p.c]), null, 0)),
							className: "min-h-11 rounded-sm px-4 font-mono text-[11px] uppercase tracking-[0.14em] shadow-[0_0_0_1px_rgba(235,230,220,0.16)]",
							children: "Quadratic seed"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						value: text,
						onChange: (e) => setText(e.target.value),
						spellCheck: false,
						className: "mt-4 min-h-[220px] w-full rounded-md bg-surface p-4 font-mono text-xs text-fg shadow-[0_0_0_1px_rgba(235,230,220,0.12)] outline-none"
					}),
					parsed.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-bad",
						children: parsed.error
					}) : result ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: `font-mono text-[11px] uppercase tracking-[0.16em] ${result.ok ? "text-ok" : "text-warn"}`,
							children: result.ok ? "Valid 2n solution" : "Not a solution"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "mt-2 space-y-1 text-sm text-muted",
							children: [result.errors.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: e }, e)), result.ok ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "No three collinear. Two per row and column." }) : null]
						})]
					}) : null
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "overflow-x-auto",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "inline-grid gap-px rounded-md bg-border p-px",
						style: { gridTemplateColumns: `repeat(${n}, minmax(12px, 1fr))` },
						children: Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_, c) => {
							const on = occupied.has(`${r},${c}`);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `aspect-square min-h-[12px] min-w-[12px] rounded-[2px] ${on ? "bg-fg" : "bg-raised"}` }, `${r}-${c}`);
						}))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 font-mono text-[11px] tabular-nums text-faint",
						children: [
							parsed.points.length,
							" points on ",
							n,
							"×",
							n
						]
					})]
				})]
			})
		]
	}) });
}
//#endregion
export { GridPage as component };
