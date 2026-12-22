#!/usr/bin/env python3
"""Decode a Kissat SAT model into a matrix JSON."""

from __future__ import annotations

import json
import sys


def main() -> None:
    m = int(sys.argv[1])
    n = int(sys.argv[2])
    path = sys.argv[3] if len(sys.argv) > 3 else None
    src = open(path) if path else sys.stdin
    lits: list[int] = []
    for line in src:
        line = line.strip()
        if not line or line[0] == "c":
            continue
        if line[0] == "s":
            if "UNSAT" in line:
                print("UNSAT", file=sys.stderr)
                sys.exit(1)
            continue
        if line[0] == "v" or line[0].isdigit() or line[0] == "-":
            parts = line[1:].split() if line[0] == "v" else line.split()
            for p in parts:
                if p == "0":
                    continue
                lits.append(int(p))
    if path:
        src.close()

    assign = {abs(x): x > 0 for x in lits}
    matrix = []
    ones = 0
    for i in range(m):
        row = []
        for j in range(n):
            v = 1 + i * n + j
            bit = 1 if assign.get(v, False) else 0
            row.append(bit)
            ones += bit
        matrix.append(row)
    json.dump({"m": m, "n": n, "s": 3, "t": 3, "ones": ones, "matrix": matrix}, sys.stdout)
    sys.stdout.write("\n")
    print(f"decoded ones={ones}", file=sys.stderr)


if __name__ == "__main__":
    main()
