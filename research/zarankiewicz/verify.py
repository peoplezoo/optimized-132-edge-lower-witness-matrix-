#!/usr/bin/env python3
"""Independent verifier for a 0-1 matrix claimed to be K_{s,t}-free.

Usage:
  python3 verify.py matrix.json
  python3 verify.py --ones 133 --s 3 --t 3 matrix.json

JSON may be either a raw matrix [[0,1,...],...] or an object with a "matrix" field.
Exit 0 iff the claim holds.
"""

from __future__ import annotations

import argparse
import json
import sys
from itertools import combinations


def kst_violations(matrix: list[list[int]], s: int, t: int) -> list[tuple]:
    m = len(matrix)
    n = len(matrix[0]) if m else 0
    bad = []
    for rows in combinations(range(m), s):
        for cols in combinations(range(n), t):
            if all(matrix[r][c] for r in rows for c in cols):
                bad.append((rows, cols))
                if len(bad) >= 8:
                    return bad
    return bad


def main() -> int:
    p = argparse.ArgumentParser()
    p.add_argument("path")
    p.add_argument("--s", type=int, default=3)
    p.add_argument("--t", type=int, default=3)
    p.add_argument("--ones", type=int, default=None, help="require at least this many ones")
    args = p.parse_args()

    with open(args.path) as f:
        data = json.load(f)
    matrix = data["matrix"] if isinstance(data, dict) and "matrix" in data else data
    if not matrix or not all(len(row) == len(matrix[0]) for row in matrix):
        print("malformed matrix", file=sys.stderr)
        return 2
    if any(v not in (0, 1) for row in matrix for v in row):
        print("non-binary entry", file=sys.stderr)
        return 2

    ones = sum(sum(row) for row in matrix)
    m, n = len(matrix), len(matrix[0])
    bad = kst_violations(matrix, args.s, args.t)
    print(f"m={m} n={n} ones={ones} K_{{{args.s},{args.t}}}-free={not bad}")
    if bad:
        print(f"violations (up to 8): {bad}")
        return 1
    if args.ones is not None and ones < args.ones:
        print(f"ones {ones} < required {args.ones}")
        return 1
    print("VERIFIED")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
