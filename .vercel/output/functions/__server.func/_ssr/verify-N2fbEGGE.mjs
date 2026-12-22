import { i as __toESM } from "../_runtime.mjs";
import { R as require_react, y as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Shell } from "./shell-B6Z67-Cp.mjs";
import { a as verifyZarankiewicz, n as WITNESS_132, r as parseMatrixText, t as MatrixGrid } from "./witness-132-DkfNyN1O.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/verify-N2fbEGGE.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function VerifyPage() {
	const [text, setText] = (0, import_react.useState)(() => JSON.stringify(WITNESS_132, null, 2));
	const [s, setS] = (0, import_react.useState)(3);
	const [t, setT] = (0, import_react.useState)(3);
	const [requireOnes, setRequireOnes] = (0, import_react.useState)("132");
	const parsed = (0, import_react.useMemo)(() => {
		try {
			return {
				matrix: parseMatrixText(text),
				error: null
			};
		} catch (err) {
			return {
				matrix: null,
				error: err.message
			};
		}
	}, [text]);
	const result = (0, import_react.useMemo)(() => {
		if (!parsed.matrix) return null;
		const m = parsed.matrix.length;
		const n = parsed.matrix[0]?.length ?? 0;
		const ones = Number(requireOnes);
		return verifyZarankiewicz({
			m,
			n,
			s,
			t,
			ones: Number.isFinite(ones) ? ones : 0,
			matrix: parsed.matrix
		}, Number.isFinite(ones) ? ones : void 0);
	}, [
		parsed.matrix,
		s,
		t,
		requireOnes
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-mono text-[11px] uppercase tracking-[0.22em] text-rule",
				children: "Independent check"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-4 font-serif text-4xl font-semibold tracking-tight",
				children: "Verifier"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 max-w-2xl text-[17px] leading-relaxed text-muted",
				children: "Paste a 0-1 matrix as JSON or whitespace. The checker enumerates every s-set of rows and t-set of columns and rejects an all-ones submatrix. It does not trust the searcher that produced the matrix."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-10 grid gap-8 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "font-mono text-[11px] uppercase tracking-[0.16em] text-faint",
						children: "Certificate"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						value: text,
						onChange: (e) => setText(e.target.value),
						spellCheck: false,
						className: "mt-2 min-h-[320px] w-full rounded-md bg-surface p-4 font-mono text-xs leading-relaxed text-fg shadow-[0_0_0_1px_rgba(235,230,220,0.12)] outline-none focus:shadow-[0_0_0_1px_rgba(235,230,220,0.4)]"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 grid grid-cols-3 gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NumField, {
								label: "s",
								value: s,
								onChange: setS
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NumField, {
								label: "t",
								value: t,
								onChange: setT
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex flex-col gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono text-[11px] uppercase tracking-[0.14em] text-faint",
									children: "min ones"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									value: requireOnes,
									onChange: (e) => setRequireOnes(e.target.value),
									className: "min-h-11 rounded-sm bg-raised px-3 font-mono text-sm text-fg shadow-[0_0_0_1px_rgba(235,230,220,0.12)] outline-none"
								})]
							})
						]
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: parsed.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "rounded-md bg-surface p-5 text-sm text-bad shadow-[0_0_0_1px_rgba(196,92,74,0.35)]",
					children: parsed.error
				}) : result ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `rounded-md p-5 shadow-[0_0_0_1px_rgba(235,230,220,0.1)] ${result.ok ? "bg-surface" : "bg-raised"}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `font-mono text-[11px] uppercase tracking-[0.18em] ${result.ok ? "text-ok" : "text-bad"}`,
								children: result.ok ? "Verified" : "Rejected"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-2 font-mono text-sm tabular-nums text-fg",
								children: [
									result.m,
									"×",
									result.n,
									" · ",
									result.ones,
									" ones · K_",
									`{${s},${t}}`,
									"-free",
									" ",
									result.kstFree ? "yes" : "no"
								]
							}),
							result.errors.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-3 space-y-1 text-sm text-bad",
								children: result.errors.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: e }, e))
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-3 text-sm leading-relaxed text-muted",
								children: [
									"No K_",
									`{${s},${t}}`,
									" submatrix. The ones-count meets the requested floor."
								]
							})
						]
					}), parsed.matrix ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-md bg-surface p-4 shadow-[0_0_0_1px_rgba(235,230,220,0.08)]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MatrixGrid, {
							matrix: parsed.matrix,
							highlight: result.violations[0] ?? null
						})
					}) : null]
				}) : null })]
			})
		]
	}) });
}
function NumField({ label, value, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "flex flex-col gap-1",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "font-mono text-[11px] uppercase tracking-[0.14em] text-faint",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			type: "number",
			min: 1,
			max: 8,
			value,
			onChange: (e) => onChange(Number(e.target.value) || 1),
			className: "min-h-11 rounded-sm bg-raised px-3 font-mono text-sm text-fg shadow-[0_0_0_1px_rgba(235,230,220,0.12)] outline-none"
		})]
	});
}
//#endregion
export { VerifyPage as component };
