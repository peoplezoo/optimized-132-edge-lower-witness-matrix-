import { i as __toESM } from "../_runtime.mjs";
import { R as require_react, _ as Link, y as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Shell } from "./shell-B6Z67-Cp.mjs";
import { t as CAMPAIGN } from "./campaign-D_FLADSc.mjs";
import { a as verifyZarankiewicz, i as runLocalSearch, n as WITNESS_132, t as MatrixGrid } from "./witness-132-DkfNyN1O.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DAgjfz6-.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Home() {
	const check = (0, import_react.useMemo)(() => verifyZarankiewicz(WITNESS_132, 132), []);
	const [hunt, setHunt] = (0, import_react.useState)(null);
	const [hunting, setHunting] = (0, import_react.useState)(false);
	function startHunt() {
		setHunting(true);
		setHunt(null);
		window.setTimeout(() => {
			const seed = (Date.now() ^ Math.random() * 4294967295) >>> 0;
			const result = runLocalSearch(16, 17, 2400, seed);
			setHunt(result);
			setHunting(false);
		}, 30);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-mono text-[11px] uppercase tracking-[0.22em] text-rule",
				children: "Live campaign · one-edge gap"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-4 max-w-3xl font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-fg sm:text-5xl",
				children: CAMPAIGN.title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-5 max-w-2xl text-[17px] leading-relaxed text-muted",
				children: CAMPAIGN.problem
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-10 grid gap-3 sm:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "Lower bound",
						value: "132",
						hint: "construction"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "Upper bound",
						value: "133",
						hint: "published, 2016"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "Gap",
						value: "1 edge",
						hint: "open as of Aug 2026"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-14 grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-lg bg-surface p-4 shadow-[0_0_0_1px_rgba(235,230,220,0.08)] sm:p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-4 flex items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-serif text-xl font-semibold",
								children: "132-edge witness"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `font-mono text-[11px] uppercase tracking-[0.14em] ${check.ok ? "text-ok" : "text-bad"}`,
								children: check.ok ? "verified" : "failed"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MatrixGrid, { matrix: WITNESS_132.matrix }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-sm leading-relaxed text-muted",
							children: "Found by destroy–repair local search in 0.47s (seed 1, 29 396 iterations). Independently checked: 132 ones, no 3×3 all-ones submatrix. This matches Afrasyab’s published lower bound — a second witness, not a new record."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5 flex flex-wrap gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/data/z16_17_132.json",
								download: true,
								className: "inline-flex min-h-11 items-center rounded-sm bg-primary px-4 font-mono text-[11px] uppercase tracking-[0.14em] text-primary-fg no-underline",
								children: "Download JSON"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/verify",
								className: "inline-flex min-h-11 items-center rounded-sm px-4 font-mono text-[11px] uppercase tracking-[0.14em] text-fg no-underline shadow-[0_0_0_1px_rgba(235,230,220,0.16)]",
								children: "Open verifier"
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-serif text-xl font-semibold",
							children: "The gap"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-[15px] leading-relaxed text-muted",
							children: CAMPAIGN.openQuestion
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-mono text-[11px] uppercase tracking-[0.16em] text-faint",
							children: "What would count as a theorem"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "mt-3 space-y-2 text-[15px] leading-relaxed text-muted",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									"A 133-edge K_",
									"{3,3}",
									"-free matrix — then Z = 133."
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									"A checkable proof that 133 ones force a K_",
									"{3,3}",
									" — then Z = 132."
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "SAT “unsat” without a DRAT/LRAT (or Farkas) certificate is not a proof." })
							]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-md bg-raised p-4 shadow-[0_0_0_1px_rgba(235,230,220,0.08)]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-mono text-[11px] uppercase tracking-[0.16em] text-faint",
									children: "Hunt in the browser"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm leading-relaxed text-muted",
									children: "2 400 destroy–repair steps on a 16×17 matrix. Slow compared to the native searcher; enough to feel the 132 plateau."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: startHunt,
									disabled: hunting,
									className: "mt-4 inline-flex min-h-11 items-center rounded-sm bg-primary px-4 font-mono text-[11px] uppercase tracking-[0.14em] text-primary-fg disabled:opacity-50",
									children: hunting ? "Searching…" : "Run local search"
								}),
								hunt ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-3 font-mono text-sm tabular-nums text-fg",
									children: [
										"best ",
										hunt.best,
										" ones · ",
										hunt.iters,
										" steps",
										hunt.best >= 133 ? " · record" : hunt.best >= 132 ? " · matched 132" : ""
									]
								}) : null
							]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-16 border-t border-border pt-10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-serif text-2xl font-semibold",
					children: "Honesty"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "mt-5 max-w-3xl list-decimal space-y-3 pl-5 text-[15px] leading-relaxed text-muted",
					children: CAMPAIGN.honesty.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: line }, line))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-14 grid gap-6 sm:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cite, {
					title: "Afrasyab 2026",
					body: "Exact Zarankiewicz values on two finite frontier slices. Certifies 132 ≤ Z(16,17,3,3) ≤ 133. arXiv:2608.08154."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cite, {
					title: "Collins–Riasanovsky–Wallace–Radziszowski 2016",
					body: "Zarankiewicz numbers and bipartite Ramsey numbers. Source of the 133 upper bound. arXiv:1604.01257."
				})]
			})
		]
	}) });
}
function Stat({ label, value, hint }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-md bg-surface px-4 py-4 shadow-[0_0_0_1px_rgba(235,230,220,0.08)]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "font-mono text-[11px] uppercase tracking-[0.16em] text-faint",
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-2 font-serif text-3xl font-semibold tabular-nums tracking-tight",
				children: value
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-1 text-sm text-muted",
				children: hint
			})
		]
	});
}
function Cite({ title, body }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "rounded-md bg-surface p-5 shadow-[0_0_0_1px_rgba(235,230,220,0.08)]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
			className: "font-serif text-lg font-semibold",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-sm leading-relaxed text-muted",
			children: body
		})]
	});
}
//#endregion
export { Home as component };
