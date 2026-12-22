import { y as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Shell } from "./shell-B6Z67-Cp.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/log-cel_Xsby.js
var import_jsx_runtime = require_jsx_runtime();
var ENTRIES = [
	{
		t: "2026-08-31 19:50 PDT",
		title: "Problem selection",
		body: "Chose a finite, machine-checkable target over a famous asymptotic. Primary: close the one-edge gap Z(16,17,3,3) ∈ {132,133} left by Afrasyab (arXiv:2608.08154, 8 Aug 2026). Secondary: no-three-in-line n=75, the smallest open 2n order in Flammenkamp’s catalogue."
	},
	{
		t: "2026-08-31 20:00 PDT",
		title: "Searcher + verifier",
		body: "Wrote an incremental K_{3,3} checker (uint64 row masks) and a destroy–repair local search in C++. Independent Python verifier enumerates all 3×3 row/column triples. Kissat 4.0.4 compiled from source for a SAT attack on 133 ones."
	},
	{
		t: "2026-08-31 20:04 PDT",
		title: "132-edge witness",
		body: "Local search reached 132 ones in 0.47s (seed 1, 29 396 iterations). Python verifier: 16×17, 132 ones, K_{3,3}-free. This matches the published lower bound. It is not a new record."
	},
	{
		t: "2026-08-31 20:05 PDT",
		title: "133 is locally hard",
		body: "Eight seconds / 485k iterations never left 132. A one-edge probe from the 132 matrix (try every zero, delete blockers, greedy refill) produced no 133. Evidence, not a proof."
	},
	{
		t: "2026-08-31 20:06 PDT",
		title: "SAT instance",
		body: "Compact CNF: for each 3-set of columns, at most two rows contain all three (AND gates + Sinz at-most-2), plus at most 139 zeros. 69 221 variables, 168 630 clauses. Kissat eliminated ~87% of variables in two minutes before an earlier run was preempted; a longer unsat-targeted run is in progress."
	},
	{
		t: "2026-08-31 20:10 PDT",
		title: "What is not claimed",
		body: "We do not claim Z(16,17,3,3)=132 or 133 until a 133-witness or a checkable unsat proof exists. We do not claim a 2n construction for n=75. Browser search is a demonstration of the landscape, not the record attempt."
	}
];
function LogPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-mono text-[11px] uppercase tracking-[0.22em] text-rule",
				children: "Lab notebook"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-4 font-serif text-4xl font-semibold tracking-tight",
				children: "Log"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-[17px] leading-relaxed text-muted",
				children: "Dated, boring, and complete enough to reconstruct the attempt. New theorems will be written here only after a verifier says so."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "mt-12 space-y-10",
				children: ENTRIES.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "border-t border-border pt-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("time", {
							className: "font-mono text-[11px] uppercase tracking-[0.16em] text-faint",
							children: e.t
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-2 font-serif text-2xl font-semibold",
							children: e.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-[15px] leading-relaxed text-muted",
							children: e.body
						})
					]
				}, e.title))
			})
		]
	}) });
}
//#endregion
export { LogPage as component };
