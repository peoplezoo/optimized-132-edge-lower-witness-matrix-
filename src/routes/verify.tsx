import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Shell } from "@/components/shell";
import { MatrixGrid } from "@/components/matrix-grid";
import { WITNESS_132 } from "@/lib/extremal/witness-132";
import {
  parseMatrixText,
  verifyZarankiewicz,
  type BitMatrix,
} from "@/lib/extremal/zarankiewicz";

export const Route = createFileRoute("/verify")({ component: VerifyPage });

function VerifyPage() {
  const [text, setText] = useState(() => JSON.stringify(WITNESS_132, null, 2));
  const [s, setS] = useState(3);
  const [t, setT] = useState(3);
  const [requireOnes, setRequireOnes] = useState("132");

  const parsed = useMemo(() => {
    try {
      const matrix = parseMatrixText(text);
      return { matrix, error: null as string | null };
    } catch (err) {
      return { matrix: null as BitMatrix | null, error: (err as Error).message };
    }
  }, [text]);

  const result = useMemo(() => {
    if (!parsed.matrix) return null;
    const m = parsed.matrix.length;
    const n = parsed.matrix[0]?.length ?? 0;
    const ones = Number(requireOnes);
    return verifyZarankiewicz(
      { m, n, s, t, ones: Number.isFinite(ones) ? ones : 0, matrix: parsed.matrix },
      Number.isFinite(ones) ? ones : undefined,
    );
  }, [parsed.matrix, s, t, requireOnes]);

  return (
    <Shell>
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-rule">
          Independent check
        </p>
        <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight">Verifier</h1>
        <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-muted">
          Paste a 0-1 matrix as JSON or whitespace. The checker enumerates every
          s-set of rows and t-set of columns and rejects an all-ones submatrix.
          It does not trust the searcher that produced the matrix.
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <div>
            <label className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
              Certificate
            </label>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              spellCheck={false}
              className="mt-2 min-h-[320px] w-full rounded-md bg-surface p-4 font-mono text-xs leading-relaxed text-fg shadow-[0_0_0_1px_rgba(235,230,220,0.12)] outline-none focus:shadow-[0_0_0_1px_rgba(235,230,220,0.4)]"
            />
            <div className="mt-4 grid grid-cols-3 gap-3">
              <NumField label="s" value={s} onChange={setS} />
              <NumField label="t" value={t} onChange={setT} />
              <label className="flex flex-col gap-1">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
                  min ones
                </span>
                <input
                  value={requireOnes}
                  onChange={(e) => setRequireOnes(e.target.value)}
                  className="min-h-11 rounded-sm bg-raised px-3 font-mono text-sm text-fg shadow-[0_0_0_1px_rgba(235,230,220,0.12)] outline-none"
                />
              </label>
            </div>
          </div>

          <div>
            {parsed.error ? (
              <div className="rounded-md bg-surface p-5 text-sm text-bad shadow-[0_0_0_1px_rgba(196,92,74,0.35)]">
                {parsed.error}
              </div>
            ) : result ? (
              <div className="flex flex-col gap-5">
                <div
                  className={`rounded-md p-5 shadow-[0_0_0_1px_rgba(235,230,220,0.1)] ${
                    result.ok ? "bg-surface" : "bg-raised"
                  }`}
                >
                  <div
                    className={`font-mono text-[11px] uppercase tracking-[0.18em] ${
                      result.ok ? "text-ok" : "text-bad"
                    }`}
                  >
                    {result.ok ? "Verified" : "Rejected"}
                  </div>
                  <p className="mt-2 font-mono text-sm tabular-nums text-fg">
                    {result.m}×{result.n} · {result.ones} ones · K_{`{${s},${t}}`}-free{" "}
                    {result.kstFree ? "yes" : "no"}
                  </p>
                  {result.errors.length ? (
                    <ul className="mt-3 space-y-1 text-sm text-bad">
                      {result.errors.map((e) => (
                        <li key={e}>{e}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      No K_{`{${s},${t}}`} submatrix. The ones-count meets the
                      requested floor.
                    </p>
                  )}
                </div>
                {parsed.matrix ? (
                  <div className="rounded-md bg-surface p-4 shadow-[0_0_0_1px_rgba(235,230,220,0.08)]">
                    <MatrixGrid
                      matrix={parsed.matrix}
                      highlight={result.violations[0] ?? null}
                    />
                  </div>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      </main>
    </Shell>
  );
}

function NumField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
}) {
  return (
    <label className="flex flex-col gap-1">
      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
        {label}
      </span>
      <input
        type="number"
        min={1}
        max={8}
        value={value}
        onChange={(e) => onChange(Number(e.target.value) || 1)}
        className="min-h-11 rounded-sm bg-raised px-3 font-mono text-sm text-fg shadow-[0_0_0_1px_rgba(235,230,220,0.12)] outline-none"
      />
    </label>
  );
}
