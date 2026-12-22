/** Literature status for the live campaign. Dates are UTC. */

export type BoundSource = {
  value: number;
  kind: "construction" | "counting" | "sat" | "published";
  citation: string;
  note: string;
  ours?: boolean;
};

export const CAMPAIGN = {
  id: "Z(16,17,3,3)",
  title: "Zarankiewicz Z(16, 17, 3, 3)",
  problem:
    "The Zarankiewicz number Z(m,n,s,t) is the maximum number of edges in a bipartite graph with parts of size m and n containing no K_{s,t}. Equivalently: the maximum number of 1s in an m×n 0-1 matrix with no s×t all-ones submatrix (rows and columns not necessarily consecutive).",
  openQuestion:
    "Afrasyab (August 2026) certified 132 ≤ Z(16,17,3,3) ≤ 133, leaving a one-edge gap. Collins–Riasanovsky–Wallace–Radziszowski (2016) supplied the 133 upper bound. Closing the gap is a finite, machine-checkable theorem: either a 133-edge K_{3,3}-free witness, or a proof that 133 ones force a K_{3,3}.",
  lower: 132,
  upper: 133,
  sources: {
    lowerPublished: {
      value: 132,
      kind: "published" as const,
      citation: "Afrasyab, arXiv:2608.08154 (Aug 2026)",
      note: "Explicit 132-edge witness, independently packaged. Matrix not printed in the paper body.",
    },
    upperPublished: {
      value: 133,
      kind: "published" as const,
      citation: "Collins–Riasanovsky–Wallace–Radziszowski, arXiv:1604.01257 (2016)",
      note: "Roman-type / computational upper bound Z(16,17,3,3) ≤ 133.",
    },
    lowerOurs: {
      value: 132,
      kind: "construction" as const,
      citation: "This lab, independent local search (2026-08-31)",
      note: "Rediscovered a 132-edge K_{3,3}-free 16×17 matrix in 0.5s. Independently verified. Does not improve the published lower bound; it is a second witness.",
      ours: true,
    },
  },
  honesty: [
    "A 132-edge construction is not a new theorem. Afrasyab already had one.",
    "A 133-edge construction would prove Z(16,17,3,3) = 133, given the published 133 upper bound.",
    "A machine-checkable proof that 133 ones force a K_{3,3} would prove Z(16,17,3,3) = 132.",
    "SAT unsatisfiability without a checkable proof (DRAT/LRAT, or an exact Farkas/counting certificate) is evidence, not a theorem.",
    "No-three-in-line for n = 75 is the smallest open 2n instance as of 2026-08-31 (Flammenkamp). We have not solved it.",
  ],
} as const;

export const NO_THREE_STATUS = {
  solvedThrough: 76,
  smallestOpen: 75,
  note: "2n constructions are known for every n ≤ 76 except n = 75, and for several larger even orders (Heule, Prellberg, Flammenkamp 2026). n = 75 is the smallest open order.",
  citations: [
    "Dudeney, 1917 (the puzzle)",
    "Guy–Kelly, 1968 (conjecture that 2n fails for large n)",
    "Flammenkamp, no3in catalogue (living table)",
    "Heule, SAT constructions n = 65,67,69–73,76 (2026)",
    "Prellberg, GPU/constraint constructions n = 61–64,66,68,74 (2026)",
  ],
} as const;
