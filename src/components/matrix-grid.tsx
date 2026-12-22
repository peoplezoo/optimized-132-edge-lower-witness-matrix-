import { useMemo, useState } from "react";
import type { BitMatrix } from "@/lib/extremal/zarankiewicz";
import { onesCount } from "@/lib/extremal/zarankiewicz";

export function MatrixGrid({
  matrix,
  highlight,
}: {
  matrix: BitMatrix;
  highlight?: { rows: number[]; cols: number[] } | null;
}) {
  const [hover, setHover] = useState<{ r: number; c: number } | null>(null);
  const m = matrix.length;
  const n = matrix[0]?.length ?? 0;
  const ones = useMemo(() => onesCount(matrix), [matrix]);
  const hRows = new Set(highlight?.rows ?? []);
  const hCols = new Set(highlight?.cols ?? []);

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <div className="flex items-baseline justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
        <span>
          {m} × {n}
        </span>
        <span className="tabular-nums text-fg">{ones} ones</span>
      </div>
      <div className="w-full min-w-0">
        <div
          className="grid w-full gap-px rounded-md bg-border p-px"
          style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}
          onMouseLeave={() => setHover(null)}
        >
          {matrix.map((row, r) =>
            row.map((bit, c) => {
              const on = bit === 1;
              const marked = hRows.has(r) && hCols.has(c);
              return (
                <button
                  key={`${r}-${c}`}
                  type="button"
                  aria-label={`row ${r} col ${c} ${on ? "one" : "zero"}`}
                  onMouseEnter={() => setHover({ r, c })}
                  className={[
                    "aspect-square w-full rounded-[2px] transition-colors duration-150",
                    on ? "bg-fg" : "bg-raised",
                    marked ? "ring-1 ring-rule" : "",
                  ].join(" ")}
                />
              );
            }),
          )}
        </div>
      </div>
      <p className="font-mono text-[11px] tabular-nums text-faint">
        {hover ? `cell (${hover.r}, ${hover.c}) = ${matrix[hover.r][hover.c]}` : "hover a cell"}
      </p>
    </div>
  );
}
