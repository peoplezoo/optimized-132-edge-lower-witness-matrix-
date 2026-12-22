#!/usr/bin/env python3
"""Encode Z(m,n,3,3) >= k as CNF.

Compact encoding:
  For each 3-set of columns, at most 2 rows contain all three (AND-gate +
  Sinz at-most-2). Plus Sinz: at most (mn-k) zeros.

Usage:
  python3 sat_encode.py 16 17 133 > z16_17_133.cnf
"""

from __future__ import annotations

import itertools
import sys


def sequential_at_most(lits: list[int], s: int, start_id: int) -> tuple[list[list[int]], int]:
    """Sinz sequential counter: at most s of the given literals are true."""
    n = len(lits)
    clauses: list[list[int]] = []
    if s < 0:
        raise ValueError("s < 0")
    if s >= n:
        return clauses, start_id
    if s == 0:
        for v in lits:
            clauses.append([-v])
        return clauses, start_id

    sreg = [[start_id + i * s + j for j in range(s)] for i in range(n - 1)]
    next_id = start_id + (n - 1) * s
    x = lits

    clauses.append([-x[0], sreg[0][0]])
    for j in range(1, s):
        clauses.append([-sreg[0][j]])

    for i in range(1, n - 1):
        clauses.append([-x[i], sreg[i][0]])
        clauses.append([-sreg[i - 1][0], sreg[i][0]])
        for j in range(1, s):
            clauses.append([-x[i], -sreg[i - 1][j - 1], sreg[i][j]])
            clauses.append([-sreg[i - 1][j], sreg[i][j]])
        clauses.append([-x[i], -sreg[i - 1][s - 1]])

    clauses.append([-x[n - 1], -sreg[n - 2][s - 1]])
    return clauses, next_id


def encode(m: int, n: int, k: int) -> tuple[int, list[list[int]]]:
    def var(i: int, j: int) -> int:
        return 1 + i * n + j

    clauses: list[list[int]] = []
    next_id = m * n + 1

    # For each column triple, at most 2 rows contain all three 1s.
    for cols in itertools.combinations(range(n), 3):
        ys: list[int] = []
        c1, c2, c3 = cols
        for r in range(m):
            a, b, c = var(r, c1), var(r, c2), var(r, c3)
            y = next_id
            next_id += 1
            ys.append(y)
            # y <=> a /\ b /\ c
            clauses.append([-y, a])
            clauses.append([-y, b])
            clauses.append([-y, c])
            clauses.append([-a, -b, -c, y])
        extra, next_id = sequential_at_most(ys, 2, next_id)
        clauses.extend(extra)

    zeros_allowed = m * n - k
    if zeros_allowed < 0:
        raise ValueError("k > m*n")
    neg_lits = [-var(i, j) for i in range(m) for j in range(n)]
    extra, next_id = sequential_at_most(neg_lits, zeros_allowed, next_id)
    clauses.extend(extra)
    return next_id - 1, clauses


def main() -> None:
    m = int(sys.argv[1]) if len(sys.argv) > 1 else 16
    n = int(sys.argv[2]) if len(sys.argv) > 2 else 17
    k = int(sys.argv[3]) if len(sys.argv) > 3 else 133
    nvars, clauses = encode(m, n, k)
    sys.stdout.write(f"c Z({m},{n},3,3) >= {k}  K_{{3,3}}-free compact\n")
    sys.stdout.write(f"p cnf {nvars} {len(clauses)}\n")
    for cl in clauses:
        sys.stdout.write(" ".join(str(x) for x in cl) + " 0\n")


if __name__ == "__main__":
    main()
