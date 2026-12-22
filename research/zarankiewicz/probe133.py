#!/usr/bin/env python3
"""From a K_{3,3}-free matrix, try to add one extra 1.

For every 0-cell: add it, then delete a smallest set of existing 1s that
restores K_{3,3}-freeness (the 1s that complete a K_{3,3} with the new cell),
then greedily refill. Report any matrix with more ones than the start.
"""

from __future__ import annotations

import json
import random
import sys
from itertools import combinations


def pop(x: int) -> int:
    return x.bit_count()


def rows_to_masks(matrix: list[list[int]]) -> list[int]:
    out = []
    for row in matrix:
        m = 0
        for j, v in enumerate(row):
            if v:
                m |= 1 << j
        out.append(m)
    return out


def masks_to_matrix(rows: list[int], n: int) -> list[list[int]]:
    return [[(r >> j) & 1 for j in range(n)] for r in rows]


def k33_free(rows: list[int]) -> bool:
    m = len(rows)
    for i in range(m):
        for j in range(i + 1, m):
            ij = rows[i] & rows[j]
            if pop(ij) < 3:
                continue
            for k in range(j + 1, m):
                if pop(ij & rows[k]) >= 3:
                    return False
    return True


def add_creates(rows: list[int], r: int, c: int) -> bool:
    bitc = 1 << c
    hits = [i for i in range(len(rows)) if i != r and (rows[i] & bitc)]
    for a in range(len(hits)):
        ra = rows[hits[a]]
        for b in range(a + 1, len(hits)):
            if pop(rows[r] & ra & rows[hits[b]]) >= 2:
                return True
    return False


def blocking_ones(rows: list[int], r: int, c: int) -> list[tuple[int, int]]:
    """Existing 1s that, together with (r,c), complete a K_{3,3}."""
    m = len(rows)
    nbits = max(rows).bit_length() if rows else 0
    bitc = 1 << c
    hits = [i for i in range(m) if i != r and (rows[i] & bitc)]
    blockers: set[tuple[int, int]] = set()
    for a in range(len(hits)):
        for b in range(a + 1, len(hits)):
            i, j = hits[a], hits[b]
            common = rows[r] & rows[i] & rows[j]
            if pop(common) >= 2:
                # the two (or more) shared columns plus c form K_{3,3}
                cols = [k for k in range(nbits) if (common >> k) & 1]
                for c1, c2 in combinations(cols, 2):
                    blockers.add((r, c1))
                    blockers.add((r, c2))
                    blockers.add((i, c1))
                    blockers.add((i, c2))
                    blockers.add((i, c))
                    blockers.add((j, c1))
                    blockers.add((j, c2))
                    blockers.add((j, c))
    return list(blockers)


def greedy_fill(rows: list[int], n: int, rng: random.Random) -> None:
    m = len(rows)
    cells = [(i, j) for i in range(m) for j in range(n) if not ((rows[i] >> j) & 1)]
    rng.shuffle(cells)
    for i, j in cells:
        if not add_creates(rows, i, j):
            rows[i] |= 1 << j


def ones_count(rows: list[int]) -> int:
    return sum(pop(r) for r in rows)


def main() -> int:
    path = sys.argv[1]
    with open(path) as f:
        data = json.load(f)
    matrix = data["matrix"] if isinstance(data, dict) else data
    m, n = len(matrix), len(matrix[0])
    start = rows_to_masks(matrix)
    assert k33_free(start)
    start_ones = ones_count(start)
    print(f"start {m}x{n} ones={start_ones}", flush=True)
    rng = random.Random(0)
    best = start_ones
    best_rows = start[:]

    zeros = [(i, j) for i in range(m) for j in range(n) if not matrix[i][j]]
    print(f"zeros={len(zeros)}", flush=True)

    for idx, (r, c) in enumerate(zeros):
        rows = start[:]
        rows[r] |= 1 << c
        blockers = blocking_ones(rows, r, c)
        # Try deleting each singleton blocker, then pairs of blockers, then all.
        # First: delete every blocker (always restores freeness).
        trials: list[list[tuple[int, int]]] = [blockers]
        # also delete only the 1s in the new row among blockers (keep the new 1)
        row_blockers = [(i, j) for (i, j) in blockers if not (i == r and j == c)]
        trials.append(row_blockers)
        # random subsets of size 1,2,3
        for _ in range(40):
            k = rng.randint(1, min(4, max(1, len(row_blockers))))
            trials.append(rng.sample(row_blockers, k))

        for delete in trials:
            cand = start[:]
            cand[r] |= 1 << c
            for i, j in delete:
                if i == r and j == c:
                    continue
                cand[i] &= ~(1 << j)
            if not k33_free(cand):
                continue
            greedy_fill(cand, n, rng)
            oc = ones_count(cand)
            if oc > best:
                best = oc
                best_rows = cand[:]
                print(f"IMPROVED ones={best} via zero ({r},{c}) del={len(delete)}", flush=True)
                if best >= start_ones + 1:
                    out = {
                        "m": m,
                        "n": n,
                        "s": 3,
                        "t": 3,
                        "ones": best,
                        "k33_free": True,
                        "matrix": masks_to_matrix(best_rows, n),
                    }
                    json.dump(out, sys.stdout)
                    sys.stdout.write("\n")
                    return 0
        if (idx + 1) % 20 == 0:
            print(f"probed {idx+1}/{len(zeros)} best={best}", flush=True)

    print(f"no improvement, best={best}", flush=True)
    out = {
        "m": m,
        "n": n,
        "s": 3,
        "t": 3,
        "ones": best,
        "k33_free": True,
        "matrix": masks_to_matrix(best_rows, n),
    }
    json.dump(out, open("/workspace/research/results/z16_17_best.json", "w"))
    return 2


if __name__ == "__main__":
    raise SystemExit(main())
