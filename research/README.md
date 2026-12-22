# Witness lab — methods

This directory is the research tree. The web app is a public face for
certificates; the theorems live or die here.

## Campaign A — Z(16, 17, 3, 3)

**Claim under attack.** Afrasyab (arXiv:2608.08154, August 2026) left

    132 ≤ Z(16,17,3,3) ≤ 133

with the upper bound from Collins–Riasanovsky–Wallace–Radziszowski
(arXiv:1604.01257, 2016). Closing the gap is a finite theorem.

**Lower bound, this lab.** `zarankiewicz/search.cpp` is a destroy–repair
local search with an incremental K_{3,3} test on uint64 row masks. Seed 1
reaches 132 ones in 0.47s. `zarankiewicz/verify.py` independently enumerates
all 3-row × 3-column submatrices. Result: `results/z16_17_132.json`.

This **matches** the published lower bound. It is a second witness, not a
new record.

**Upper bound, this lab.** `zarankiewicz/sat_encode.py` writes CNF for
“K_{3,3}-free and at least 133 ones”:

- for every 3-set of columns, at most two rows contain all three
  (AND-gate Tseitin + Sinz at-most-2);
- at most 139 zeros (Sinz on the negated cell variables).

Kissat 4.0.4 (`research/kissat`, git 8af8e56) is the solver. A SAT model
decodes to a 133-edge witness (`decode_model.py`). An UNSAT answer is
**not** a theorem until a DRAT/LRAT proof is produced and checked, or an
exact counting/Farkas certificate is written. Solver logs are evidence.

## Campaign B — no-three-in-line, n = 75

Smallest open 2n order in Flammenkamp’s catalogue as of 2026-08-31.
`no_three/search.cpp` is a 2-opt local search on 2-regular biregular
point sets. It has not produced a 2n construction for n = 75.

## How to replay

```
g++ -O3 -march=native -std=c++17 -o zarankiewicz/search zarankiewicz/search.cpp
./zarankiewicz/search 16 17 132 3 1 > results/z16_17_132.json
python3 zarankiewicz/verify.py --ones 132 results/z16_17_132.json
```
